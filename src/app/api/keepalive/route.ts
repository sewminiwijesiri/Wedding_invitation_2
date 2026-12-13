import crypto from "crypto";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";

function isAuthorized(authHeader: string | null): boolean {
  const cronSecret = process.env.CRON_SECRET?.trim();
  if (!cronSecret) return true;
  if (!authHeader || !authHeader.startsWith("Bearer ")) return false;
  const provided = authHeader.slice("Bearer ".length).trim();
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(cronSecret, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request: Request) {
  const authHeader = request.headers.get("authorization");
  if (!isAuthorized(authHeader)) {
    return Response.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  const adminDb = getSupabaseAdminClient();
  if (!adminDb.ok) {
    return Response.json(
      { ok: false, error: "Supabase secret key not configured" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const { error } = await adminDb.client
    .from("rsvps")
    .select("id")
    .limit(1);

  if (error) {
    console.error("Supabase keepalive error:", error.code, error.message);
    return Response.json(
      { ok: false, error: "Database keepalive failed" },
      { status: 502, headers: { "Cache-Control": "no-store" } }
    );
  }

  return Response.json(
    {
      ok: true,
      database: "active",
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
