import { env } from "cloudflare:workers";
import { describe, expect, it } from "vitest";
import app from "../app/index.ts";

const request = (path: string, init?: RequestInit) => app.request(path, init, env);

describe("app", () => {
  it.each([
    ["/", "en"],
    ["/ja", "ja"],
  ])("%s を表示できる", async (path, lang) => {
    const res = await request(path);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain(`<html lang="${lang}">`);
  });

  it("/en は / へリダイレクトする", async () => {
    const res = await request("/en");
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("/");
  });

  it("末尾スラッシュはスラッシュなしへリダイレクトする", async () => {
    const res = await request("/ja/");
    expect(res.status).toBe(301);
    expect(new URL(res.headers.get("Location")!).pathname).toBe("/ja");
  });

  it("存在しないページは 404 のエラーページ", async () => {
    const res = await request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("404 Not Found");
  });

  it("セキュリティヘッダーを付ける", async () => {
    const res = await request("/");
    expect(res.headers.get("Content-Security-Policy")).toContain("script-src 'none'");
  });

  it("同じ IP からのリクエストが多すぎると 429 を返す", async () => {
    const headers = { "CF-Connecting-IP": "203.0.113.1" };
    for (let i = 0; i < 60; i++) {
      expect((await request("/", { headers })).status).toBe(200);
    }
    const res = await request("/", { headers });
    expect(res.status).toBe(429);
    expect(res.headers.get("Retry-After")).toBe("60");
    expect(await res.text()).toContain("429 Too Many Requests");

    const other = await request("/", { headers: { "CF-Connecting-IP": "203.0.113.2" } });
    expect(other.status).toBe(200);
  });
});
