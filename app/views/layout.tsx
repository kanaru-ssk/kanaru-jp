import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { BASE_URL, EMAIL, GITHUB_URL, LINKEDIN_URL, NOTE_URL, X_URL } from "../lib/constant.ts";
import { DEFAULT_LANG, LANG, LANGS } from "../lib/lang.ts";
import type { Meta } from "../lib/meta.ts";
import { Logo } from "./components/logo.tsx";
import globalHref from "./global.css?url";

type Props = { meta: Meta; children: Child };

export function Layout({ meta: { lang, title, descriptions, noindex }, children }: Props) {
  const description = descriptions.join(" ");
  const canonicalUrl = `${BASE_URL}${lang === DEFAULT_LANG ? "" : `/${lang}`}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: title,
    description,
    email: EMAIL,
    url: canonicalUrl,
    image: `${BASE_URL}/avatar.webp`,
    sameAs: [GITHUB_URL, LINKEDIN_URL, X_URL, NOTE_URL],
  };

  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang={lang}>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="icon" type="image/x-icon" href="/favicon.ico" />
          <link rel="stylesheet" href={globalHref} />
          <link rel="canonical" href={canonicalUrl} />
          <link rel="alternate" hreflang="en" href={BASE_URL} />
          <link rel="alternate" hreflang="ja" href={`${BASE_URL}/ja`} />
          <link rel="alternate" hreflang="x-default" href={BASE_URL} />
          <title>{title}</title>
          <meta name="description" content={description} />
          <meta property="og:title" content={title} />
          <meta property="og:site_name" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={`${BASE_URL}/ogp.png`} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:url" content={canonicalUrl} />
          <meta property="og:type" content="website" />
          <meta property="og:locale" content={lang === LANG.JAPANESE ? "ja_JP" : "en_US"} />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={`${BASE_URL}/ogp.png`} />
          <meta name="twitter:card" content="summary_large_image" />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <link rel="sitemap" href="/sitemap.xml" />
          <script type="application/ld+json">{raw(JSON.stringify(jsonLd))}</script>
        </head>
        <body class="layout">
          <header class="header">
            <Logo height={48} width={104} />
            <div class="langs">
              {LANGS.map((l) =>
                lang === l ? (
                  <span>{l}</span>
                ) : (
                  <a href={l === DEFAULT_LANG ? "/" : `/${l}`} hreflang={l}>
                    {l}
                  </a>
                ),
              )}
            </div>
          </header>
          <main class="main">{children}</main>
          <footer class="footer">
            &copy; {new Date().getFullYear()} {title} (preview test)
          </footer>
        </body>
      </html>
    </>
  );
}
