import type { VRequest, VResponse } from "./_lib/security";
import { categoryList, loadCatalog } from "./_lib/catalog";
import {
  DISCLAIMER,
  hasVerifiedProductEvidence,
  productForLanguage,
  type Product,
} from "../client/src/catalog";

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه");
}

function localReply(message: string, lang: string, products: Product[]) {
  const english = lang === "en";
  const query = normalize(message);
  const cameraTerms = [
    "كاميرا",
    "كاميرات",
    "مراقبه",
    "cctv",
    "camera",
    "surveillance",
    "ptz",
  ];
  const intercomTerms = [
    "انتركم",
    "انتركوم",
    "جرس",
    "باب",
    "intercom",
    "doorbell",
    "door phone",
  ];
  const lockTerms = ["قفل", "اقفال", "الاقفال", "lock", "smart lock"];
  const exact = products.filter(product =>
    [product.model, product.name].some(
      value =>
        normalize(value).includes(query) || query.includes(normalize(value))
    )
  );
  const askedCamera = cameraTerms.some(term => query.includes(normalize(term)));
  const askedIntercom = intercomTerms.some(term =>
    query.includes(normalize(term))
  );
  const askedLock = lockTerms.some(term => query.includes(normalize(term)));
  const relevant = exact.length
    ? exact
    : products.filter(product => {
        const category = normalize(`${product.category} ${product.name}`);
        return (
          (askedCamera && /كامير|camera|ptz|مراقب/.test(category)) ||
          (askedIntercom &&
            /انتركم|اجراس|جرس|intercom|doorbell|باب/.test(category)) ||
          (askedLock && /اقفال|قفل|lock/.test(category))
        );
      });
  const shortlist = relevant.filter(hasVerifiedProductEvidence).slice(0, 3);

  if (
    /\b(wi.?fi|ip)\b/.test(query) &&
    /(فرق|الفرق|difference|versus|vs)/.test(query)
  ) {
    return english
      ? "Wi-Fi describes a wireless network connection, while IP identifies a network-camera system and may use wired Ethernet or wireless links depending on the model. Check the site’s coverage and cabling; the store should confirm compatibility for the selected models."
      : "باختصار: Wi‑Fi يصف اتصالًا لاسلكيًا بالشبكة، أما IP فيصف كاميرا/نظامًا شبكيًا وقد يعمل بسلك Ethernet أو لاسلكيًا بحسب الموديل. نحدد الخيار بعد معرفة تغطية الشبكة والتمديدات، والمتجر يؤكد التوافق للموديلات المختارة.";
  }

  const list = shortlist.map(product => {
    const view = english ? productForLanguage(product, "en") : product;
    return `${view.name} (${view.model})`;
  });
  if (list.length) {
    const caution = english
      ? `Price, local stock, warranty, and installation fit still need store confirmation. ${DISCLAIMER}.`
      : `السعر والمخزون المحلي والضمان وملاءمة التركيب تحتاج تأكيد المتجر. ${DISCLAIMER}.`;
    const intro = english
      ? "These verified models in the catalog may be relevant: "
      : "قد تناسبك هذه الموديلات الموثقة في الكتالوج: ";
    return `${intro}${list.join(english ? ", " : "، ")}. ${caution}`;
  }

  return english
    ? `I can help narrow down cameras, intercoms/doorbells, and smart locks, but I can’t confirm price, stock, or warranty. Tell me the site type, indoor/outdoor use, approximate number of locations, internet availability, and whether installation is needed. ${DISCLAIMER}.`
    : `أقدر أساعدك تختار بين الكاميرات والإنتركم/الأجراس والأقفال الذكية، لكن ما أقدر أؤكد السعر أو المخزون أو الضمان. وش نوع المكان؟ وهل الاستخدام داخلي أو خارجي؟ وكم نقطة تقريبًا؟ وهل الإنترنت والتركيب متوفران؟ ${DISCLAIMER}.`;
}

export default async function handler(req: VRequest, res: VResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  const message =
    typeof req.body?.message === "string"
      ? req.body.message.trim().slice(0, 2000)
      : "";
  const lang = req.body?.lang === "en" ? "en" : "ar";
  if (!message) return res.status(400).json({ error: "Message is required" });

  const catalogData = await loadCatalog();
  const products = catalogData.products;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey)
    return res
      .status(200)
      .json({
        reply: localReply(message, lang, products),
        mode: "local",
        setupMessage:
          "Set GEMINI_API_KEY in the server environment to enable Gemini.",
      });
  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const localizedProducts =
      lang === "en"
        ? products.map(product => productForLanguage(product, "en"))
        : products;
    const catalog = localizedProducts.map(product => ({
      name: product.name,
      category: product.category,
      model: product.model,
      description: product.description,
      verifiedSpecs: product.verifiedSpecs || [],
      manufacturerPage: product.manufacturerPage || "",
      sourceUrls: product.sourceUrls || [],
      verifiedModel: product.verifiedModel === true,
    }));
    const categories = categoryList(products);
    const system = `You are DAEM AI, a concise Arabic-first security-systems advisor for DAEM VISION in Riyadh. Use only the supplied verified catalog facts. A model can be recommended by name only when verifiedModel is true. Do not infer specifications from a model number or a similar product. Never invent or claim price, local stock, warranty, installation availability, compatibility, certifications, sales, or ratings. The catalog is informational; say that ${DISCLAIMER}. Use verifiedSpecs and source pages when explaining a model. Ask concise practical questions when needed. Respond in ${lang === "ar" ? "Arabic" : "English"}. Available categories: ${categories.join(" | ")}. Catalog JSON: ${JSON.stringify(catalog)}`;
    const history = Array.isArray(req.body?.history)
      ? req.body.history
          .slice(-8)
          .map((item: any) => ({
            role: item?.who === "user" ? "user" : "model",
            parts: [{ text: String(item?.text || "").slice(0, 1000) }],
          }))
      : [];
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [...history, { role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.25, maxOutputTokens: 700 },
        }),
      }
    );
    if (!response.ok) throw new Error(`Gemini responded ${response.status}`);
    const data = (await response.json()) as any;
    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((part: any) => part.text || "")
      .join("")
      .trim();
    if (!reply) throw new Error("Empty Gemini response");
    return res.status(200).json({ reply, mode: "gemini" });
  } catch {
    return res
      .status(200)
      .json({
        reply: localReply(message, lang, products),
        mode: "local",
        setupMessage:
          "Gemini could not be reached. Check GEMINI_API_KEY, model access, and network settings.",
      });
  }
}
