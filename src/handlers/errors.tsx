import type { ErrorHandler, NotFoundHandler } from "hono";
import { NotFoundLayout } from "../components/not-found-layout";
import { DEFAULT_LANG } from "../lib/lang";
import { getMeta } from "../lib/meta";

export const notFound: NotFoundHandler = (c) => {
  const meta = getMeta(DEFAULT_LANG);
  c.status(404);
  return c.render(<NotFoundLayout />, {
    ...meta,
    title: `404 Not Found | ${meta.title}`,
    noindex: true,
  });
};

export const internalServerError: ErrorHandler = (err, c) => {
  console.error(err);
  const meta = getMeta(DEFAULT_LANG);
  c.status(500);
  return c.render(<h1>500 Internal Server Error</h1>, {
    ...meta,
    title: `500 Internal Server Error | ${meta.title}`,
    noindex: true,
  });
};
