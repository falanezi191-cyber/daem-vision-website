import {
  CATEGORIES,
  PRODUCTS,
  type CatalogSource,
  type Product,
  type ProductFields,
} from "../../client/src/catalog";
import { supabase } from "./supabase";

export type LoadedCatalog = {
  products: Product[];
  source: CatalogSource;
  advisory: boolean;
};
const iconByCategory: Record<string, string> = {
  "كاميرات المراقبة": "camera",
  "كاميرات داخلية": "camera",
  "كاميرات خارجية": "outdoor",
  PTZ: "ptz",
  "Wi‑Fi": "wifi",
  IP: "ip",
  "DVR / NVR": "recorder",
  "التخزين والشبكات": "network",
  "الأقفال الذكية": "lock",
  "الأجراس والإنتركم": "intercom",
  "التحكم بالدخول": "access",
  الملحقات: "tools",
};

function fromDatabase(value: unknown): Product[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((row: any) => {
    if (
      !row ||
      row.active !== true ||
      typeof row.id !== "string" ||
      !row.id.trim() ||
      typeof row.name !== "string" ||
      !row.name.trim() ||
      typeof row.category !== "string" ||
      !row.category.trim()
    )
      return [];
    const stringField = (key: string, fallback = "") =>
      typeof row[key] === "string" ? row[key] : fallback;
    const base = PRODUCTS.find(product => product.id === row.id);
    const english: Partial<ProductFields> = {};
    if (base?.translations?.en) {
      for (const field of Object.keys(
        base.translations.en
      ) as (keyof ProductFields)[]) {
        if (row[field] === base[field])
          english[field] = base.translations.en[field];
      }
    }
    const translations = Object.keys(english).length
      ? { en: english }
      : undefined;
    return [
      {
        id: row.id,
        name: row.name,
        company: stringField("company", "خيارات استرشادية"),
        model: stringField("model", "يُحدد بعد معرفة الاحتياج"),
        category: row.category,
        connection: stringField("connection"),
        usage: stringField("usage"),
        description: stringField("description"),
        icon: iconByCategory[row.category] || base?.icon || "camera",
        ...(base?.image ? { image: base.image } : {}),
        ...(base?.manufacturerPage
          ? { manufacturerPage: base.manufacturerPage }
          : {}),
        ...(base?.sourceUrls ? { sourceUrls: base.sourceUrls } : {}),
        ...(base?.imageSourcePage
          ? { imageSourcePage: base.imageSourcePage }
          : {}),
        ...(base?.copyrightStatus
          ? { copyrightStatus: base.copyrightStatus }
          : {}),
        ...(base?.verifiedSpecs ? { verifiedSpecs: base.verifiedSpecs } : {}),
        ...(typeof base?.verifiedModel === "boolean"
          ? { verifiedModel: base.verifiedModel }
          : {}),
        ...(translations ? { translations } : {}),
      },
    ];
  });
}

export async function loadCatalog(): Promise<LoadedCatalog> {
  try {
    const result = await supabase<unknown[]>("products", {
      query:
        "select=id,name,company,model,category,connection,usage,description,active&active=eq.true&order=updated_at.desc",
    });
    if (result.configured && !result.error) {
      const products = fromDatabase(result.data);
      if (products.length)
        return { products, source: "supabase", advisory: false };
    }
  } catch {
    // A broken or unavailable database must not prevent the public catalog from loading.
  }
  return { products: PRODUCTS, source: "static", advisory: true };
}

export function categoryList(products: Product[]): string[] {
  return [
    ...new Set([
      ...CATEGORIES.slice(1),
      ...products.map(product => product.category),
    ]),
  ];
}
