import type { User } from "@supabase/supabase-js";
import type { Context, Next } from "hono";
import { authClient } from "../lib/supabase";

export type AppEnv = {
  Variables: {
    user: User;
  };
};

export const requireAuth = async (c: Context<AppEnv>, next: Next) => {
  const authHeader = c.req.header("authorization") ?? "";
  const token = authHeader.replace("Bearer ", "").trim();

  if (!token) {
    return c.json({ error: "Missing bearer token." }, 401);
  }

  const { data, error } = await authClient.auth.getUser(token);
  if (error || !data?.user) {
    return c.json({ error: "Invalid or expired token." }, 401);
  }

  c.set("user", data.user);
  return next();
};

/** Require X-Admin-Key header to match ADMIN_API_KEY env. Use for GET /brands/all and GET /categories/all. */
export const requireAdmin = async (c: Context, next: Next) => {
  const adminKey = process.env.ADMIN_API_KEY;
  if (!adminKey) {
    return c.json({ error: "Admin access not configured." }, 503);
  }
  const headerKey = c.req.header("x-admin-key") ?? "";
  if (headerKey !== adminKey) {
    return c.json({ error: "Invalid or missing admin key." }, 401);
  }
  return next();
};
