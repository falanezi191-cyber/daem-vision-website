import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { CATEGORIES, PRODUCTS, categoryForLanguage, hasVerifiedProductEvidence, parseCatalogResponse, productForLanguage } from "./catalog";

describe("catalog translations and validation", () => {
  it("provides English text for advisory options and verified products", () => {
    expect(PRODUCTS.filter(product => product.id.startsWith("p"))).toHaveLength(24);
    const verified = PRODUCTS.filter(hasVerifiedProductEvidence);
    expect(verified).toHaveLength(47);
    for (const product of verified) {
      expect(product.image).toBeTruthy();
      expect(existsSync(resolve(process.cwd(), "client/public", product.image!.slice(1)))).toBe(true);
    }
    for (const product of PRODUCTS) {
      const english = productForLanguage(product, "en");
      const requiredFields = hasVerifiedProductEvidence(product)
        ? ["name", "company", "model", "category", "description"] as const
        : ["name", "company", "model", "category", "connection", "usage", "description"] as const;
      for (const field of requiredFields) {
        expect(english[field], `${product.id}.${field}`).toBeTruthy();
      }
      expect(english.name).not.toBe(product.name);
      expect(english.description).not.toBe(product.description);
      expect(english.category).toMatch(/^[A-Za-z0-9 /&-]+$/);
    }
    expect(categoryForLanguage(CATEGORIES[1], "en")).toBe("Security cameras");
    expect(categoryForLanguage(CATEGORIES[1], "ar")).toBe(CATEGORIES[1]);
  });

  it("rejects malformed API data and validates safe product fields", () => {
    expect(parseCatalogResponse({ products: [], source: "static", advisory: true })).toBeNull();
    expect(parseCatalogResponse({ products: [{ id: "x", name: "", category: "c" }], source: "supabase", advisory: false })).toBeNull();
    const parsed = parseCatalogResponse({ products: [{ id: "x", name: "Item", category: "New", active: false, icon: "<script>" }], source: "supabase", advisory: false });
    expect(parsed?.products[0]).toMatchObject({ id: "x", name: "Item", category: "New", icon: "camera" });
    expect(parsed?.products[0]).not.toHaveProperty("active");
    expect(hasVerifiedProductEvidence(parsed!.products[0])).toBe(false);
  });

  it("keeps localized verified specs and image-rights notes", () => {
    const parsed = parseCatalogResponse({
      products: [{
        id: "verified-item",
        name: "كاميرا",
        company: "Maker",
        model: "M-1",
        category: "كاميرات المراقبة",
        connection: "PoE",
        usage: "",
        description: "وصف",
        verifiedModel: true,
        verifiedSpecs: ["معلومة موثقة"],
        image: "/images/products/m-1.webp",
        manufacturerPage: "https://example.com/model",
        sourceUrls: ["https://example.com/model"],
        imageSourcePage: "https://example.com/model",
        copyrightStatus: "الإذن التجاري غير معلوم",
        translations: {
          en: {
            name: "Camera",
            category: "Security cameras",
            verifiedSpecs: ["Verified fact"],
            copyrightStatus: "Commercial permission not stated",
          },
        },
      }],
      source: "static",
      advisory: true,
    });
    const english = productForLanguage(parsed!.products[0], "en");
    expect(hasVerifiedProductEvidence(parsed!.products[0])).toBe(true);
    expect(english.verifiedSpecs).toEqual(["Verified fact"]);
    expect(english.copyrightStatus).toBe("Commercial permission not stated");
    expect(parsed!.products[0].image).toBe("/images/products/m-1.webp");
  });
});
