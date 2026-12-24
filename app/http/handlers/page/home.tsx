import { defineHandler } from "../../factory.ts";
import type { Lang } from "../../../lib/lang.ts";
import { getMeta } from "../../../lib/meta.ts";
import { HomePage } from "../../views/pages/home.tsx";

export const homeHandler = (lang: Lang) => defineHandler(() => <HomePage meta={getMeta(lang)} />);
