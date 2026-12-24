import { defineHandler } from "../../factory.ts";

// 英語版は / が正規の URL なので、/en は / へリダイレクトする
export const enHandler = defineHandler((c) => c.redirect("/", 301));
