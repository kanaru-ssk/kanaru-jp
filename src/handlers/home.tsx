import { defineHandler } from "hono/handler";
import { HomeLayout } from "../components/home-layout";
import type { Lang } from "../lib/lang";
import { getMeta } from "../lib/meta";

/** GET / (英語) と GET /ja (日本語) */
export const showHome = (lang: Lang) =>
  defineHandler((c) => {
    const meta = getMeta(lang);
    return c.render(<HomeLayout descriptions={meta.descriptions} title={meta.title} />, meta);
  });

/** GET /en (英語版は / が正規の URL のため、重複を避けてリダイレクトする) */
export const redirectToHome = defineHandler((c) => c.redirect("/", 301));
