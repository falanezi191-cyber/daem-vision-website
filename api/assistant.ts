import type { VRequest, VResponse } from "./_lib/security";
import { categoryList, loadCatalog } from "./_lib/catalog";
import { DISCLAIMER, productForLanguage, type Product } from "../client/src/catalog";

function localReply(message: string, lang: string, products: Product[]) {
  const candidates = lang === "en" ? products.map((product) => productForLanguage(product, "en")) : products;
  const hits = candidates.filter((product) => [product.name, product.category, product.connection, product.usage].some((value) => message.toLocaleLowerCase().includes(value.toLocaleLowerCase()))).slice(0, 3);
  if (lang === "en") return `Local fallback: I can suggest categories, but cannot confirm model, specifications, price, stock, or warranty. ${hits.length ? `Relevant catalog categories: ${hits.map((product) => product.name).join(", ")}.` : "Please share the site type, indoor/outdoor needs, approximate number of camera points, internet access, and whether remote viewing is needed."} ${DISCLAIMER}.`;
  return `المساعد المحلي: أستطيع اقتراح فئات فقط، ولا أؤكد الموديل أو المواصفات أو السعر أو المخزون أو الضمان. ${hits.length ? `فئات ذات صلة في الكتالوج: ${hits.map((product) => product.name).join("، ")}.` : "اذكر نوع المكان، داخلي/خارجي، عدد النقاط التقريبي، توفر الإنترنت، وهل تحتاج مشاهدة عن بُعد."} ${DISCLAIMER}.`;
}

export default async function handler(req: VRequest, res: VResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const message = typeof req.body?.message === "string" ? req.body.message.trim().slice(0, 2000) : "";
  const lang = req.body?.lang === "en" ? "en" : "ar";
  if (!message) return res.status(400).json({ error: "Message is required" });

  const catalogData = await loadCatalog();
  const products = catalogData.products;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(200).json({ reply: localReply(message, lang, products), mode: "local", setupMessage: "Set GEMINI_API_KEY in the server environment to enable Gemini." });
  try {
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const localizedProducts = lang === "en" ? products.map((product) => productForLanguage(product, "en")) : products;
    const catalog = localizedProducts.map((product) => ({ name: product.name, category: product.category, connection: product.connection, usage: product.usage, description: product.description }));
    const categories = categoryList(products);
    const system = `You are DAEM AI, a concise Arabic-first security systems category advisor for DAEM VISION in Riyadh. Use only the supplied catalog categories and descriptions. Never invent or claim prices, stock, warranty, exact specifications, product models, compatibility, sales figures, or ratings. The entries are advisory options, not confirmed inventory; state that ${DISCLAIMER}. Ask practical clarifying questions when needed. Recommend categories only, explain that the store must confirm actual details. If asked outside scope, politely redirect. Respond in ${lang === "ar" ? "Arabic" : "English"}. Available categories: ${categories.join(" | ")}. Catalog data: ${JSON.stringify(catalog)}`;
    const history = Array.isArray(req.body?.history) ? req.body.history.slice(-8).map((item: any) => ({ role: item?.who === "user" ? "user" : "model", parts: [{ text: String(item?.text || "").slice(0, 1000) }] })) : [];
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [...history, { role: "user", parts: [{ text: message }] }], generationConfig: { temperature: 0.35, maxOutputTokens: 650 } }),
    });
    if (!response.ok) throw new Error(`Gemini responded ${response.status}`);
    const data = await response.json() as any;
    const reply = data?.candidates?.[0]?.content?.parts?.map((part: any) => part.text || "").join("").trim();
    if (!reply) throw new Error("Empty Gemini response");
    return res.status(200).json({ reply, mode: "gemini" });
  } catch {
    return res.status(200).json({ reply: localReply(message, lang, products), mode: "local", setupMessage: "Gemini could not be reached. Check GEMINI_API_KEY, model access, and network settings." });
  }
}
