import { describe, expect, it } from "vitest";
import { parsePublicEnv, parseServerEnv, validateEnv } from "@/lib/env";

describe("Environment variable validation", () => {
  const validEnv = {
    NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_test_key",
    SUPABASE_SERVICE_ROLE_KEY: "sb_secret_test_key",
    GEMINI_API_KEY: "test_gemini_key",
    GEMINI_MODEL: "gemini-3.1-flash",
    NEXT_PUBLIC_APP_URL: "http://localhost:3000",
  };

  it("validates complete server environment configuration", () => {
    const parsed = parseServerEnv(validEnv);
    expect(parsed.GEMINI_MODEL).toBe("gemini-3.1-flash");
    expect(parsed.NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
  });

  it("validates public environment variables without leaking server keys", () => {
    const parsed = parsePublicEnv(validEnv);
    expect(parsed.NEXT_PUBLIC_SUPABASE_URL).toBe("https://example.supabase.co");
    expect("GEMINI_API_KEY" in parsed).toBe(false);
    expect("SUPABASE_SERVICE_ROLE_KEY" in parsed).toBe(false);
  });

  it("reports missing required variables via validateEnv", () => {
    const result = validateEnv({
      GEMINI_API_KEY: "only_gemini",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.missing).toContain("NEXT_PUBLIC_SUPABASE_URL");
      expect(result.missing).toContain("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
      expect(result.missing).toContain("SUPABASE_SERVICE_ROLE_KEY");
    }
  });
});
