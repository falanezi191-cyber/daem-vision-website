import { describe, expect, it } from "vitest";
import { CATEGORIES, PRODUCTS, categoryForLanguage, parseCatalogResponse, productForLanguage } from "./catalog";

describe("catalog translations and validation", () => {
  it("provides English marketing text for all 24 static options and translates categories", () => {
    expect(PRODUCTS).toHaveLength(24);
    for (const product of PRODUCTS) {
      const english = productForLanguage(product, "en");
      for (const field of ["name", "company", "model", "category", "connection", "usage", "description"] as const) {
        expect(english[field], `${product.id}.${field}`).toBeTruthy();
      }
      expect(english.name).not.toBe(product.name);
      expect(english.description).not.toBe(product.description);
      expect(english.category).toMatch(/^[A-Za-z0-9 /&-]+$/);
    }
    expect(categoryForLanguage(CATEGORIES[1], "en")).toBe("Indoor cameras");
    expect(categoryForLanguage(CATEGORIES[1], "ar")).toBe(CATEGORIES[1]);
  });

  it("rejects malformed API data and validates safe product fields", () => {
    expect(parseCatalogResponse({ products: [], source: "static", advisory: true })).toBeNull();
    expect(parseCatalogResponse({ products: [{ id: "x", name: "", category: "c" }], source: "supabase", advisory: false })).toBeNull();
    const parsed = parseCatalogResponse({ products: [{ id: "x", name: "Item", category: "New", active: false, icon: "<script>" }], source: "supabase", advisory: false });
    expect(parsed?.products[0]).toMatchObject({ id: "x", name: "Item", category: "New", icon: "camera" });
    expect(parsed?.products[0]).not.toHaveProperty("active");
  });
});
