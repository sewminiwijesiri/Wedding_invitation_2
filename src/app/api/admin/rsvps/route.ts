import { isAdminAuthenticated } from "@/lib/adminAuth";
import { getSupabaseAdminClient } from "@/lib/supabaseServer";

export interface AdminRsvpRow {
  id: number;
  full_name: string;
  attending: "yes" | "no";
  liquor_count: number;
  message: string;
  submitted_at: string | null;
  created_at: string;
}

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const adminDb = getSupabaseAdminClient();
  if (!adminDb.ok) {
    if (adminDb.reason === "publishable_only") {
      return Response.json(
        {
          error:
            "Your .env.local currently uses a publishable key (sb_publishable_...). Replace SUPABASE_SERVICE_ROLE_KEY with your sb_secret_... key from Supabase Project Settings -> API Keys to read RSVPs.",
          code: "PUBLISHABLE_KEY_ONLY",
        },
        { status: 503 }
      );
    }

    return Response.json(
      {
        error:
          "Supabase credentials are missing. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local.",
        code: "MISSING_SUPABASE_ENV",
      },
      { status: 503 }
    );
  }

  const { data, error } = await adminDb.client
    .from("rsvps")
    .select(
      "id, full_name, attending, liquor_count, message, submitted_at, created_at"
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase admin fetch error:", error.code, error.message);
    return Response.json(
      { error: "Failed to load RSVPs from Supabase." },
      { status: 502 }
    );
  }

  const rows = (data ?? []) as AdminRsvpRow[];
  let attendingParties = 0;
  let declinedParties = 0;
  let totalLiquorCount = 0;

  for (const row of rows) {
    if (row.attending === "yes") {
      attendingParties++;
      totalLiquorCount += row.liquor_count ?? 0;
    } else {
      declinedParties++;
    }
  }

  return Response.json({
    rows,
    summary: {
      totalResponses: rows.length,
      attendingParties,
      declinedParties,
      totalLiquorCount,
    },
  });
}

export async function DELETE(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawId = Number(searchParams.get("id"));
  if (!Number.isInteger(rawId) || rawId <= 0) {
    return Response.json({ error: "Valid RSVP id required" }, { status: 400 });
  }

  const adminDb = getSupabaseAdminClient();
  if (!adminDb.ok) {
    return Response.json(
      { error: "Supabase secret key not configured" },
      { status: 503 }
    );
  }

  const { error } = await adminDb.client
    .from("rsvps")
    .delete()
    .eq("id", rawId);

  if (error) {
    console.error("Supabase admin delete error:", error.code, error.message);
    return Response.json(
      { error: "Failed to delete RSVP entry" },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}
