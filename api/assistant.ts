import type { VRequest, VResponse } from "./_lib/security";
import { categoryList, loadCatalog } from "./_lib/catalog";
import {
  DISCLAIMER,
  hasVerifiedProductEvidence,
  productForLanguage,
  type Product,
} from "../client/src/catalog";

type Language = "ar" | "en";
type ChatTurn = { who: "user" | "ai"; text: string };

function normalize(value: string) {
  return value
    .toLocaleLowerCase()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه");
}

function hasAny(text: string, terms: string[]) {
  return terms.some(term => text.includes(normalize(term)));
}

function parseHistory(value: unknown): ChatTurn[] {
  if (!Array.isArray(value)) return [];
  return value
    .slice(-8)
    .filter(
      (item: any) =>
        (item?.who === "user" || item?.who === "ai") &&
        typeof item?.text === "string"
    )
    .map((item: any) => ({
      who: item.who,
      text: item.text.slice(0, 1000),
    }));
}

function localReply(
  message: string,
  lang: Language,
  products: Product[],
  history: ChatTurn[] = []
) {
  const english = lang === "en";
  const query = normalize(message).replace(/[.!?؟،؛,]+/g, " ").trim();
  const priorUserText = normalize(
    history
      .filter(turn => turn.who === "user")
      .slice(-4)
      .map(turn => turn.text)
      .join(" ")
  );
  const greetingOnly =
    /^(السلام عليكم(?: ورحمه الله(?: وبركاته)?)?|وعليكم السلام(?: ورحمه الله(?: وبركاته)?)?|هلا(?: والله)?|اهلا(?: وسهلا)?|مرحبا|صباح الخير|مساء الخير|hi|hello|hey|good morning|good evening)$/.test(
      query
    );
  if (greetingOnly)
    return english
      ? "Hello! How can I help you today? Tell me what you’re looking to secure, and we’ll take it from there."
      : "وعليكم السلام ورحمة الله، هلا والله! وش أقدر أساعدك فيه اليوم؟ قلّي وش المكان ووش ودّك تأمّنه، ونمشيها سوا.";

  if (
    /^(شكرا|مشكور|مشكوره|يعطيك العافيه|تسلم|تسلمين|thanks|thank you|thx)$/.test(
      query
    )
  )
    return english
      ? "You’re welcome! If you want, tell me a little about the place and I can help narrow down the documented options."
      : "العفو، بالخدمة! إذا ودّك قلّي عن المكان واحتياجك، وأساعدك نضيّق الخيارات الموثقة.";

  if (/^(كيف حالك|شلونك|كيفك|how are you|how is it going)$/.test(query))
    return english
      ? "I’m here and ready to help. What are you planning to secure?"
      : "بخير دامك بخير! وش المكان اللي ودّك تأمّنه؟";

  if (
    /(من انت|وش تسوي|كيف تساعدني|what can you do|who are you|what do you do)/.test(
      query
    )
  )
    return english
      ? "I can help you explore documented cameras, intercoms, and doorbells, and think through what may fit your site. I can’t confirm price, stock, warranty, or compatibility—that needs the store’s confirmation."
      : "أنا مساعد DAEM؛ أساعدك تستكشف موديلات الكاميرات والإنتركم/الأجراس الموثقة، ونفهم احتياج المكان سوا. ما أقدر أؤكد السعر أو التوفر أو الضمان أو التوافق؛ هذي يأكدها المتجر.";

  const cameraTerms = [
    "كاميرا",
    "كاميرات",
    "مراقبه",
    "cctv",
    "camera",
    "cameras",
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
  const cameraDetailFollowUp = hasAny(query, [
    "التصوير",
    "تصوير",
    "الصورة",
    "وضوح الصورة",
    "الدقة",
    "بالليل",
    "ليلي",
    "الرؤية الليلية",
    "الاضاءة",
    "التغطية",
    "low light",
    "night vision",
    "night",
    "image quality",
    "resolution",
    "zoom",
    "infrared",
    "does it",
    "how does it",
    "can it",
    "its",
  ]);
  const unrelatedRequest = hasAny(query, [
    "العنوان",
    "عنوانكم",
    "موقع المتجر",
    "رقم الهاتف",
    "ساعات العمل",
    "address",
    "location",
    "phone number",
    "opening hours",
    "contact details",
  ]);
  const followUp =
    !unrelatedRequest &&
    (cameraDetailFollowUp ||
      /^(طيب|تمام|ممتاز|وش رايك|ايش رايك|وش تنصح|وش الافضل|ايش الافضل|انسب خيار|والخيار الثاني|والثاني|وهذي|وهذا|داخل|خارج|بالخارج|برا|بره|outside|inside|indoor|outdoor|and|what about|how about|which one|tell me more|more on|how much|is it available|كم سعرها|متوفر|can you explain)(?:\s|$)/.test(
        query
      ));
  const relevantContext = followUp ? priorUserText : "";
  const exact = products.filter(product =>
    [product.model, product.name].some(
      value =>
        normalize(value).includes(query) ||
        (query.length > 2 && query.includes(normalize(value)))
    )
  );
  const askedCamera =
    hasAny(query, cameraTerms) || hasAny(relevantContext, cameraTerms);
  const askedIntercom =
    hasAny(query, intercomTerms) || hasAny(relevantContext, intercomTerms);
  const askedLock = hasAny(query, lockTerms) || hasAny(relevantContext, lockTerms);

  const asksCommercialFact = hasAny(query, [
    "كم سعر",
    "سعر",
    "بكم",
    "كم يكلف",
    "price",
    "how much",
    "cost",
    "available",
    "availability",
    "in stock",
    "stock",
    "متوفر",
    "موجود",
    "المخزون",
    "ضمان",
    "warranty",
    "guarantee",
  ]);
  if (asksCommercialFact)
    return english
      ? `I don’t have confirmed pricing, local stock, or warranty details, so I don’t want to guess. Send me the model name if you have it, and I can share what the documented catalog says. ${DISCLAIMER}.`
      : `ما عندي سعر أو توفر أو ضمان مؤكد، وما أبي أخمّن عليك. إذا عندك اسم الموديل ارسله لي، وأقولك وش المعلومات الموثقة عنه. ${DISCLAIMER}.`;

  if (
    askedCamera &&
    hasAny(query, ["التصوير", "تصوير", "بالليل", "ليلي", "الرؤية الليلية", "low light", "night vision", "night"])
  )
    return english
      ? "Low-light performance depends on the exact camera model, and I don’t want to assume a feature from the category alone. Which model are you looking at? I can help check its documented specifications."
      : "التصوير بالليل يعتمد على موديل الكاميرا نفسه، وما ودي أفترض ميزة من اسم الفئة بس. أي موديل تقصد؟ أقدر أراجع لك المواصفات الموثقة عنه.";

  if (
    /\b(wi.?fi|ip)\b/.test(query) &&
    /(فرق|الفرق|difference|versus|vs)/.test(query)
  )
    return english
      ? "Quick version: Wi‑Fi is a wireless network connection; IP describes a network-camera system that may use wired Ethernet or wireless links, depending on the model. Tell me about the site’s internet and cabling, and I can help you compare the documented options."
      : "باختصار: Wi‑Fi اتصال لاسلكي بالشبكة، وIP يصف نظام كاميرات شبكي ممكن يتصل بسلك أو لاسلكيًا حسب الموديل. علّمني عن الإنترنت والتمديدات بالمكان، وأساعدك تقارن الخيارات الموثقة.";

  const relevant = exact.length
    ? exact
    : products.filter(product => {
        const category = normalize(`${product.category} ${product.name}`);
        return (
          (askedCamera && /كامير|camera|ptz|مراقب/.test(category)) ||
          (askedIntercom && /انتركم|اجراس|جرس|intercom|doorbell|باب/.test(category)) ||
          (askedLock && /اقفال|قفل|lock/.test(category))
        );
      });
  const shortlist = relevant.filter(hasVerifiedProductEvidence).slice(0, 3);

  if (askedLock && shortlist.length === 0)
    return english
      ? "I don’t currently have a source-verified smart-lock model to recommend, and I don’t want to make one up. Tell me what kind of door and access method you have in mind, and I can help you prepare the right questions for the store."
      : "ما عندي حاليًا موديل قفل ذكي موثّق أقدر أوصي فيه، وما ودي أختلق لك. وش نوع الباب وطريقة الدخول اللي تفكر فيها؟ أساعدك تجهّز الأسئلة المناسبة للمتجر.";

  if (shortlist.length) {
    const list = shortlist.map(product => {
      const view = english ? productForLanguage(product, "en") : product;
      return `${view.name} (${view.model})`;
    });
    const intro = english
      ? "From the documented catalog, these may be worth a look: "
      : "من الموديلات الموثقة، ممكن تناسبك: ";
    const caution = english
      ? "Price, local stock, warranty, and installation compatibility still need store confirmation."
      : "السعر والمخزون المحلي والضمان وملاءمة التركيب تحتاج تأكيد من المتجر.";
    const next = english
      ? "What kind of site is it, and will the camera be indoors or outdoors?"
      : "وش نوع المكان؟ وبتكون الكاميرا داخلية أو خارجية؟";
    return `${intro}${list.join(english ? ", " : "، ")}. ${caution} ${next} ${DISCLAIMER}.`;
  }

  if (askedCamera || askedIntercom)
    return english
      ? "I couldn’t find a source-verified model for that exact request in the catalog. I’d rather not guess. Is this for a home, shop, or office—and what do you want it to do?"
      : "ما لقيت موديل موثّق يطابق طلبك بالضبط في الكتالوج، وما ودي أخمّن. المكان بيت ولا محل ولا مكتب؟ ووش أهم شيء تحتاجه منه؟";

  return english
    ? "Sure, I can help you narrow it down. Are you looking at cameras, an intercom/doorbell, or another security need? Tell me what kind of place it is, and we’ll go step by step."
    : "أكيد أساعدك. تدور كاميرات، إنتركم/جرس، ولا عندك احتياج أمني ثاني؟ قلّي المكان بيت ولا محل ولا مكتب، ونمشيها خطوة خطوة.";
}

function localNotice(lang: Language, temporary = false) {
  if (lang === "en")
    return temporary
      ? "The local catalog guide is answering for now; confirm price, stock, and warranty with the store."
      : "The local guide is active; please confirm price, stock, and warranty with the store.";
  return temporary
    ? "الدليل المحلي يرد عليك مؤقتًا؛ السعر والتوفر والضمان يؤكدها المتجر."
    : "الدليل المحلي متاح؛ السعر والتوفر والضمان يؤكدها المتجر.";
}

export default async function handler(req: VRequest, res: VResponse) {
  if (req.method !== "POST")
    return res.status(405).json({ error: "Method not allowed" });
  const message =
    typeof req.body?.message === "string"
      ? req.body.message.trim().slice(0, 2000)
      : "";
  const lang: Language = req.body?.lang === "en" ? "en" : "ar";
  const history = parseHistory(req.body?.history);
  if (!message) return res.status(400).json({ error: "Message is required" });

  const catalogData = await loadCatalog();
  const products = catalogData.products;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey)
    return res.status(200).json({
      reply: localReply(message, lang, products, history),
      mode: "local",
      setupMessage: localNotice(lang),
    });

  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const verifiedProducts = products.filter(hasVerifiedProductEvidence);
    const localizedProducts =
      lang === "en"
        ? verifiedProducts.map(product => productForLanguage(product, "en"))
        : verifiedProducts;
    const catalog = localizedProducts.map(product => ({
      name: product.name,
      category: product.category,
      model: product.model,
      description: product.description,
      verifiedSpecs: product.verifiedSpecs || [],
      manufacturerPage: product.manufacturerPage || "",
      sourceUrls: product.sourceUrls || [],
      verifiedModel: true,
    }));
    const categories = categoryList(products);
    const system = `You are DAEM VISION's warm, conversational product guide in Riyadh. Reply in ${lang === "ar" ? "Arabic" : "English"}. In Arabic, use natural light Saudi colloquial speech (friendly and respectful, not exaggerated or overly formal); in English, sound natural and helpful. Respond to greetings naturally—if the user says السلام عليكم, answer وعليكم السلام ورحمة الله. Use recent conversation context and do not restart the conversation with a canned pitch. Answer the user's actual message first, then ask at most one useful follow-up question. Be concise (usually 2–5 sentences). Use only the supplied verified catalog facts; recommend a model by name only if it is present in that catalog. Never invent or claim price, local stock, warranty, installation availability, compatibility, certifications, sales, or ratings. If a fact is not supplied, say plainly that the store needs to confirm it. The catalog is informational; say that ${DISCLAIMER}. Do not take orders, promise appointments, or claim a purchase is confirmed. Available categories: ${categories.join(" | ")}. Verified catalog JSON: ${JSON.stringify(catalog)}`;
    const contents = history.map(turn => ({
      role: turn.who === "user" ? "user" : "model",
      parts: [{ text: turn.text }],
    }));
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: system }] },
          contents: [...contents, { role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.65, maxOutputTokens: 500 },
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
    return res.status(200).json({
      reply: localReply(message, lang, products, history),
      mode: "local",
      setupMessage: localNotice(lang, true),
    });
  }
}
