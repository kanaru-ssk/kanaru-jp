import { describe, expect, it } from "vite-plus/test";
import app from "./index";

describe("ページ", () => {
  it.each([
    ["/", "en"],
    ["/ja", "ja"],
  ])("%s を表示できる", async (path, lang) => {
    const res = await app.request(path);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/html");
    expect(await res.text()).toContain(`<html lang="${lang}">`);
  });

  it("/en は / へリダイレクトする", async () => {
    const res = await app.request("/en");
    expect(res.status).toBe(301);
    expect(res.headers.get("Location")).toBe("/");
  });

  it("存在しないページは 404", async () => {
    const res = await app.request("/no/such/page");
    expect(res.status).toBe(404);
    expect(await res.text()).toContain("404 Not Found");
  });
});

it("末尾スラッシュはスラッシュなしへリダイレクトする", async () => {
  const res = await app.request("/ja/");
  expect(res.status).toBe(301);
  expect(new URL(res.headers.get("Location")!).pathname).toBe("/ja");
});
