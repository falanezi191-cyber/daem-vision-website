import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "./products";
import { loadCatalog } from "./_lib/catalog";
import { PRODUCTS, productForLanguage } from "../client/src/catalog";
import type { VResponse } from "./_lib/security";

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
function responseCapture() {
  const result: { code?: number; headers: Record<string, string>; body?: unknown } = { headers: {} };
  const res = {
    status(code: number) { result.code = code; return this; },
    json(body: unknown) { result.body = body; },
    setHeader(name: string, value: string) { result.headers[name] = value; },
    end() {},
  } as VResponse;
  return { res, result };
}

describe("public products API", () => {
  it("returns the imported advisory catalog when Supabase is not configured", async () => {
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    const { res, result } = responseCapture();
    await handler({ method: "GET", headers: {} }, res);
    expect(result.code).toBe(200);
    expect(result.headers["Cache-Control"]).toContain("public");
    expect(result.body).toMatchObject({ source: "static", advisory: true });
    expect((result.body as any).products).toHaveLength(24);
    expect(JSON.stringify(result.body)).not.toContain("SERVICE_ROLE_KEY");
  });

  it("uses active Supabase data when present and filters inactive rows", async () => {
    vi.stubEnv("SUPABASE_URL", "https://supabase.invalid");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-service-key");
    const seeded = PRODUCTS[0];
    const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify([
      { id: "active", name: "Camera", category: "Cameras", active: true, company: "Advisory", updated_at: "2026-01-01" },
      { ...seeded, active: true },
      { id: "inactive", name: "Hidden", category: "Cameras", active: false },
    ]), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const catalog = await loadCatalog();
    expect(catalog).toMatchObject({ source: "supabase", advisory: false });
    expect(catalog.products.map((product) => product.id)).toEqual(["active", "p01"]);
    expect(catalog.products[0].icon).toBe("camera");
    expect(productForLanguage(catalog.products[1], "en").name).toBe("Indoor security camera");
    expect(JSON.stringify(catalog)).not.toContain("test-service-key");
  });

  it("falls back to static data if the Supabase request fails and rejects other methods", async () => {
    vi.stubEnv("SUPABASE_URL", "https://supabase.invalid");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "test-service-key");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    expect(await loadCatalog()).toMatchObject({ source: "static", advisory: true });
    const { res, result } = responseCapture();
    await handler({ method: "POST", headers: {} }, res);
    expect(result.code).toBe(405);
  });
});
