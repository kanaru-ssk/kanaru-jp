import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../../../lib/constant.ts";
import type { Meta } from "../../../lib/meta.ts";
import { Profile } from "../components/profile.tsx";
import { Layout } from "../layout.tsx";

const links = [
  { label: "GitHub", url: GITHUB_URL },
  { label: "LinkedIn", url: LINKEDIN_URL },
];

type Props = { meta: Meta };

export function HomePage({ meta }: Props) {
  return (
    <Layout meta={meta}>
      <div class="home-page">
        <Profile title={meta.title} avatar="/avatar.webp" alt={meta.title} />
        <p class="links">
          {links.map((link) => (
            <a href={link.url} rel="noopener noreferrer" target="_blank">
              {link.label}
            </a>
          ))}
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </p>
        <p>
          {meta.descriptions.map((description, i) => (
            <>
              {i !== 0 && <br />}
              {description}
            </>
          ))}
        </p>
      </div>
    </Layout>
  );
}
