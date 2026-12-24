import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { secureHeaders } from "hono/secure-headers";
import { disableSSG } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import type { AppEnv } from "./factory.ts";
import { errorHandler } from "./handlers/error-handler.tsx";
import { enHandler } from "./handlers/page/en.ts";
import { homeHandler } from "./handlers/page/home.tsx";
import { LANG } from "../lib/lang.ts";
import { rateLimitMiddleware } from "./middleware/rate-limit.ts";

const app = new Hono<AppEnv>();

app.use(
  secureHeaders({
    contentSecurityPolicy: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'none'"],
      styleSrc: ["'self'"],
      formAction: ["'self'"],
      frameAncestors: ["'none'"],
    },
  }),
);
app.use(rateLimitMiddleware);
app.use(trimTrailingSlash({ alwaysRedirect: true }));

app.get("/", homeHandler(LANG.ENGLISH));
app.get("/ja", homeHandler(LANG.JAPANESE));
app.get("/en", disableSSG(), enHandler);

app.notFound(() => {
  throw new HTTPException(404);
});
app.onError(errorHandler);

export default app;
