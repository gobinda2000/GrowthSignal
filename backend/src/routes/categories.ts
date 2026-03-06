import { Hono, type Context } from "hono";
import { adminClient } from "../lib/supabase";
import { queue } from "../lib/queue";
import { requireAuth, requireAdmin, type AppEnv } from "../middleware/auth";

export const categoriesRoutes = new Hono<AppEnv>();

const getNamePayload = async (c: Context<AppEnv>) => {
  const body = await c.req.json().catch(() => ({}));
  const name = String((body as { name?: string })?.name ?? "").trim();
  if (!name) {
    return { error: c.json({ error: "Name is required." }, 400) };
  }
  return { name };
};

/** Get all categories (no session filter). Requires X-Admin-Key header. */
categoriesRoutes.get("/all", requireAdmin, async (c) => {
  const { data, error } = await adminClient
    .from("categories")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return c.json({ error: error.message }, 400);
  }
  return c.json({ data });
});

/** Get categories by user_id. No Bearer token; requires X-Admin-Key header. */
categoriesRoutes.get("/by-user/:userId", requireAdmin, async (c) => {
  const userId = c.req.param("userId");
  const { data, error } = await adminClient
    .from("categories")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    return c.json({ error: error.message }, 400);
  }
  return c.json({ data });
});

categoriesRoutes.get("/", requireAuth, async (c) => {
  const user = c.get("user");
  const { data, error } = await adminClient
    .from("categories")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    return c.json({ error: error.message }, 400);
  }

  return c.json({ data });
});

categoriesRoutes.post("/", requireAuth, async (c) => {
  const user = c.get("user");
  const payload = await getNamePayload(c);
  if ("error" in payload) return payload.error;

  const { data, error } = await adminClient
    .from("categories")
    .insert({ name: payload.name, user_id: user.id })
    .select("*")
    .single();

  if (error) {
    return c.json({ error: error.message }, 400);
  }

  await queue?.add("entity-created", {
    type: "category",
    id: data.id,
    userId: user.id,
  });

  return c.json({ data }, 201);
});

categoriesRoutes.put("/:id", requireAuth, async (c) => {
  const user = c.get("user");
  const payload = await getNamePayload(c);
  if ("error" in payload) return payload.error;

  const { data, error } = await adminClient
    .from("categories")
    .update({ name: payload.name })
    .eq("id", c.req.param("id"))
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) {
    return c.json({ error: error.message }, 400);
  }

  return c.json({ data });
});

categoriesRoutes.delete("/:id", requireAuth, async (c) => {
  const user = c.get("user");
  const { data, error } = await adminClient
    .from("categories")
    .delete()
    .eq("id", c.req.param("id"))
    .eq("user_id", user.id)
    .select("*")
    .single();

  if (error) {
    return c.json({ error: error.message }, 400);
  }

  return c.json({ data });
});
