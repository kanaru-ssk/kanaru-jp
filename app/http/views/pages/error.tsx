import type { Child } from "hono/jsx";
import type { Meta } from "../../../lib/meta.ts";
import { Profile } from "../components/profile.tsx";
import { Layout } from "../layout.tsx";

type Props = { meta: Meta; title: string; message?: Child };

export function ErrorPage({ meta, title, message }: Props) {
  return (
    <Layout meta={{ ...meta, title: `${title} | ${meta.title}`, noindex: true }}>
      <Profile title={title} avatar="/avatar-sad.webp" alt="" />
      {message && <p>{message}</p>}
      <p>
        <a href="/">Return Home</a>
      </p>
    </Layout>
  );
}
