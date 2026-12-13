import crypto from "crypto";
import {
  getSupabaseAdminClient,
  getSupabaseServerClient,
} from "@/lib/supabaseServer";

interface PreviousRsvpMatch {
  fullName?: unknown;
  attending?: unknown;
  message?: unknown;
}

interface RsvpPayload {
  id?: unknown;
  updateToken?: unknown;
  previousRecord?: PreviousRsvpMatch;
  fullName?: unknown;
  attending?: unknown;
  liquorCount?: unknown;
  message?: unknown;
  submittedAt?: unknown;
}

function getEditTokenSecret(): string | null {
  return (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.ADMIN_PASSWORD
  )?.trim() || null;
}

function createRsvpEditToken(id: number): string | null {
  const secret = getEditTokenSecret();
  if (!secret) return null;
  return crypto
    .createHmac("sha256", `rsvp-edit:${secret}`)
    .update(String(id))
    .digest("hex");
}

function verifyRsvpEditToken(id: number, token: unknown): boolean {
  if (typeof token !== "string" || !token) return false;
  const expected = createRsvpEditToken(id);
  if (!expected) return false;
  const tokenBuf = Buffer.from(token, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (tokenBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(tokenBuf, expectedBuf);
}

async function saveRsvp(request: Request) {
  let body: RsvpPayload;
  try {
    body = (await request.json()) as RsvpPayload;
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  if (!fullName) {
    return Response.json(
      { error: "Full name is required" },
      { status: 400 }
    );
  }

  const attending = body.attending === "no" ? "no" : "yes";
  const rawLiquor = Number(body.liquorCount);
  const liquorCount =
    attending === "yes" && Number.isFinite(rawLiquor)
      ? Math.max(0, Math.min(10, Math.round(rawLiquor)))
      : 0;

  const sanitized = {
    fullName,
    attending,
    liquorCount,
    message: typeof body.message === "string" ? body.message.trim() : "",
    submittedAt:
      typeof body.submittedAt === "string" && body.submittedAt.trim()
        ? body.submittedAt.trim()
        : new Date().toISOString(),
  };

  const hasId = body.id !== undefined && body.id !== null;
  const parsedId = hasId ? Number(body.id) : null;
  if (hasId && (!Number.isInteger(parsedId) || (parsedId ?? 0) <= 0)) {
    return Response.json({ error: "Invalid RSVP id" }, { status: 400 });
  }
  if (parsedId !== null && !verifyRsvpEditToken(parsedId, body.updateToken)) {
    return Response.json({ error: "Invalid update token" }, { status: 403 });
  }

  const adminDb = getSupabaseAdminClient();
  const supabase = getSupabaseServerClient();
  const webhookUrl = process.env.RSVP_WEBHOOK_URL?.trim();

  if (!supabase && !webhookUrl) {
    return Response.json({ ok: true, mode: "local", data: sanitized });
  }

  let savedId: number | null = null;
  let updatedExisting = false;

  if (adminDb.ok) {
    const db = adminDb.client;
    const rowValues = {
      full_name: sanitized.fullName,
      attending: sanitized.attending,
      liquor_count: sanitized.liquorCount,
      message: sanitized.message,
      submitted_at: sanitized.submittedAt,
    };

    let targetId: number | null = parsedId;

    // Legacy client records created before id/updateToken tracking fall back to matching the exact previous entry
    if (targetId === null && body.previousRecord) {
      const prevName =
        typeof body.previousRecord.fullName === "string"
          ? body.previousRecord.fullName.trim()
          : "";
      const prevAttending =
        body.previousRecord.attending === "no" ? "no" : "yes";
      const prevMessage =
        typeof body.previousRecord.message === "string"
          ? body.previousRecord.message.trim()
          : "";

      if (prevName) {
        const { data: legacyMatch } = await db
          .from("rsvps")
          .select("id")
          .eq("full_name", prevName)
          .eq("attending", prevAttending)
          .eq("message", prevMessage)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (legacyMatch?.id) {
          targetId = legacyMatch.id;
        }
      }
    }

    if (targetId !== null) {
      const { data: updated, error: updateError } = await db
        .from("rsvps")
        .update(rowValues)
        .eq("id", targetId)
        .select("id")
        .maybeSingle();

      if (updateError) {
        console.error(
          "Supabase RSVP update error:",
          updateError.code,
          updateError.message
        );
        return Response.json(
          { error: "Failed to update RSVP in database" },
          { status: 502 }
        );
      }

      if (updated?.id) {
        savedId = updated.id;
        updatedExisting = true;
      }
    }

    if (savedId === null) {
      const { data: inserted, error: insertError } = await db
        .from("rsvps")
        .insert(rowValues)
        .select("id")
        .single();

      if (insertError) {
        console.error(
          "Supabase RSVP insert error:",
          insertError.code,
          insertError.message
        );
        return Response.json(
          { error: "Failed to save RSVP to database" },
          { status: 502 }
        );
      }

      savedId = inserted.id;
    }
  } else if (supabase) {
    const { error } = await supabase.from("rsvps").insert({
      full_name: sanitized.fullName,
      attending: sanitized.attending,
      liquor_count: sanitized.liquorCount,
      message: sanitized.message,
      submitted_at: sanitized.submittedAt,
    });

    if (error) {
      console.error("Supabase RSVP insert error:", error.code, error.message);
      return Response.json(
        { error: "Failed to save RSVP to database" },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(sanitized),
        redirect: "follow",
      });

      if (!upstream.ok) {
        return Response.json(
          { error: "Failed to record RSVP to spreadsheet" },
          { status: 502 }
        );
      }
    } catch {
      return Response.json(
        { error: "Unable to reach RSVP spreadsheet service" },
        { status: 502 }
      );
    }
  }

  const updateToken =
    savedId !== null ? createRsvpEditToken(savedId) ?? undefined : undefined;

  return Response.json({
    ok: true,
    mode: supabase ? "supabase" : "webhook",
    updated: updatedExisting,
    data: {
      ...sanitized,
      ...(savedId !== null ? { id: savedId } : {}),
      ...(updateToken ? { updateToken } : {}),
    },
  });
}

export async function POST(request: Request) {
  return saveRsvp(request);
}

export async function PUT(request: Request) {
  return saveRsvp(request);
}
