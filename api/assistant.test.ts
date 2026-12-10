import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "./assistant";
import type { VResponse } from "./_lib/security";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function responseCapture() {
  const result: { code?: number; body?: any } = {};
  const res = {
    status(code: number) {
      result.code = code;
      return this;
    },
    json(body: unknown) {
      result.body = body;
    },
    setHeader() {},
    end() {},
  } as VResponse;
  return { res, result };
}

describe("DAEM AI local fallback", () => {
  it("does not present unverified advisory categories as confirmed models", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("SUPABASE_URL", "");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
    const { res, result } = responseCapture();
    await handler({ method: "POST", headers: {}, body: { message: "أبحث عن قفل ذكي", lang: "ar" } }, res);
    expect(result.code).toBe(200);
    expect(result.body.mode).toBe("local");
    expect(result.body.reply).toMatch(/ما أقدر أؤكد|تحتاج تأكيد المتجر/);
    expect(result.body.reply).not.toContain("كاميرا مراقبة داخلية (يُحدد");
  });

  it("rejects empty questions and methods other than POST", async () => {
    const { res, result } = responseCapture();
    await handler({ method: "POST", headers: {}, body: { message: " " } }, res);
    expect(result.code).toBe(400);
    const second = responseCapture();
    await handler({ method: "GET", headers: {} }, second.res);
    expect(second.result.code).toBe(405);
  });
});
