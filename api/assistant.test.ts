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

async function ask(body: Record<string, unknown>) {
  vi.stubEnv("GEMINI_API_KEY", "");
  vi.stubEnv("SUPABASE_URL", "");
  vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "");
  const { res, result } = responseCapture();
  await handler({ method: "POST", headers: {}, body }, res);
  return result;
}

describe("DAEM AI local conversational fallback", () => {
  it("answers an Arabic greeting warmly instead of jumping into a product pitch", async () => {
    const result = await ask({ message: "السلام عليكم", lang: "ar" });
    expect(result.code).toBe(200);
    expect(result.body.mode).toBe("local");
    expect(result.body.reply).toMatch(/وعليكم السلام/);
    expect(result.body.reply).toMatch(/هلا والله/);
  });

  it("keeps the selected English language for an ordinary greeting", async () => {
    const result = await ask({ message: "Hello", lang: "en" });
    expect(result.body.reply).toMatch(/Hello!/);
    expect(result.body.reply).toMatch(/help you today/i);
    expect(result.body.reply).not.toMatch(/السلام|أقدر/);
  });

  it("uses recent conversation context but never invents a price", async () => {
    const result = await ask({
      message: "كم سعرها؟",
      lang: "ar",
      history: [{ who: "user", text: "أبحث عن كاميرا للبيت" }],
    });
    expect(result.body.reply).toMatch(/ما عندي سعر أو توفر|ما أقدر أؤكد/);
    expect(result.body.reply).not.toMatch(/السعر هو|ريال/);
  });

  it("carries topic context into a follow-up but not an unrelated question", async () => {
    const history = [{ who: "user", text: "أبحث عن كاميرا للبيت" }];
    const followUp = await ask({
      message: "وش رايك؟",
      lang: "ar",
      history,
    });
    expect(followUp.body.reply).toMatch(/من الموديلات الموثقة/);

    const unrelated = await ask({
      message: "متى تأسس المتجر؟",
      lang: "ar",
      history,
    });
    expect(unrelated.body.reply).not.toMatch(/من الموديلات الموثقة/);
  });

  it("understands Arabic and English low-light follow-ups without inventing specs", async () => {
    const arabic = await ask({
      message: "وكيف التصوير بالليل؟",
      lang: "ar",
      history: [{ who: "user", text: "أبحث عن كاميرا للبيت" }],
    });
    expect(arabic.body.reply).toMatch(/التصوير بالليل يعتمد على موديل الكاميرا/);
    expect(arabic.body.reply).toMatch(/أي موديل تقصد/);

    const english = await ask({
      message: "How does it handle low light?",
      lang: "en",
      history: [{ who: "user", text: "I need a camera for home" }],
    });
    expect(english.body.reply).toMatch(/Low-light performance depends on the exact camera model/);
    expect(english.body.reply).toMatch(/documented specifications/);
  });

  it("does not present advisory smart-lock categories as verified models", async () => {
    const result = await ask({ message: "أبحث عن قفل ذكي", lang: "ar" });
    expect(result.body.reply).toMatch(/ما عندي حاليًا موديل قفل ذكي موثّق/);
    expect(result.body.reply).not.toContain("كاميرا مراقبة داخلية (يُحدد");
  });

  it("answers thanks conversationally", async () => {
    const result = await ask({ message: "شكراً", lang: "ar" });
    expect(result.body.reply).toMatch(/العفو/);
    expect(result.body.reply).toMatch(/بالخدمة/);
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
