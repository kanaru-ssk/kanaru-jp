import { Hono } from "hono";
import { disableSSG } from "hono/ssg";
import { trimTrailingSlash } from "hono/trailing-slash";
import { internalServerError, notFound } from "./handlers/errors";
import { redirectToHome, showHome } from "./handlers/home";
import { LANG } from "./lib/lang";
import { renderer } from "./renderer";

const app = new Hono();

app.use(trimTrailingSlash({ alwaysRedirect: true }));
app.use(renderer);

// トップページ (SSG)
app.get("/", showHome(LANG.ENGLISH));
app.get("/ja", showHome(LANG.JAPANESE));
app.get("/en", disableSSG(), redirectToHome);

app.notFound(notFound);
app.onError(internalServerError);

export default app;
