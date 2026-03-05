import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { serve } from "@hono/node-server";
import { brandsRoutes } from "./routes/brands";
import { categoriesRoutes } from "./routes/categories";
import type { AppEnv } from "./middleware/auth";

const port = Number(process.env.PORT ?? 4000);
const frontendOrigin = process.env.FRONTEND_ORIGIN;

const app = new Hono<AppEnv>();

app.use(
  "/*",
  cors({
    origin: frontendOrigin ? [frontendOrigin] : "*",
    credentials: true,
  })
);

app.get("/health", (c) =>
  c.json({ ok: true, timestamp: new Date().toISOString() })
);

app.route("/brands", brandsRoutes);
app.route("/categories", categoriesRoutes);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "Unexpected server error." }, 500);
});

serve(
  {
    fetch: app.fetch,
    port,
  },
  () => {
    console.log(`Hono API listening on port ${port}`);
  }
);
