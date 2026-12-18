import { CAREER_START_DATE } from "./constant.ts";
import { getDiffYear } from "./date.ts";
import { getDictionary, type Lang } from "./lang.ts";

export type Meta = {
  lang: Lang;
  title: string;
  descriptions: string[];
  noindex?: boolean;
};

export function getMeta(lang: Lang): Meta {
  const yearOfExperience = getDiffYear(CAREER_START_DATE, new Date());
  return { lang, ...getDictionary(lang, yearOfExperience) };
}
