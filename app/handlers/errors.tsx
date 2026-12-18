import type { ErrorHandler } from "hono";
import { HTTPException } from "hono/http-exception";
import type { AppEnv } from "../factory.ts";
import { DEFAULT_LANG } from "../lib/lang.ts";
import { getMeta } from "../lib/meta.ts";
import { ErrorPage } from "../views/pages/error.tsx";

export const errorHandler: ErrorHandler<AppEnv> = (err, c) => {
  const meta = getMeta(DEFAULT_LANG);
  if (err instanceof HTTPException && err.status === 404) {
    const message = (
      <>
        Sorry, we couldn’t find the page you were looking for.
        <br />
        It might have been moved or deleted.
      </>
    );
    return c.html(<ErrorPage meta={meta} title="404 Not Found" message={message} />, 404);
  }
  if (err instanceof HTTPException && err.status === 429) {
    const message = "Too many requests. Please wait a moment and try again.";
    return c.html(<ErrorPage meta={meta} title="429 Too Many Requests" message={message} />, 429, {
      "Retry-After": "60",
    });
  }
  if (err instanceof HTTPException) {
    return c.html(<ErrorPage meta={meta} title={String(err.status)} />, err.status);
  }
  console.error(err);
  return c.html(<ErrorPage meta={meta} title="500 Internal Server Error" />, 500);
};
