import { createClient, type SupabaseClient } from "@supabase/supabase-js";

function getSupabaseUrl(): string | null {
  return (
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  )?.trim() || null;
}

export function getSupabaseServerClient(): SupabaseClient | null {
  const url = getSupabaseUrl();

  const key = (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )?.trim();

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export type AdminSupabaseResult =
  | { ok: true; client: SupabaseClient }
  | { ok: false; reason: "missing" | "publishable_only" };

export function getSupabaseAdminClient(): AdminSupabaseResult {
  const url = getSupabaseUrl();
  const secretOrServiceKey = (
    process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
  )?.trim();

  if (!url || !secretOrServiceKey) {
    return { ok: false, reason: "missing" };
  }

  if (secretOrServiceKey.startsWith("sb_publishable_")) {
    return { ok: false, reason: "publishable_only" };
  }

  return {
    ok: true,
    client: createClient(url, secretOrServiceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    }),
  };
}
