import { defineHandler } from "../factory.ts";
import type { Lang } from "../lib/lang.ts";
import { getMeta } from "../lib/meta.ts";
import { HomePage } from "../views/pages/home.tsx";

export const homeHandler = (lang: Lang) => defineHandler(() => <HomePage meta={getMeta(lang)} />);

// 英語版は / が正規の URL なので、/en は / へリダイレクトする
export const enHandler = defineHandler((c) => c.redirect("/", 301));
