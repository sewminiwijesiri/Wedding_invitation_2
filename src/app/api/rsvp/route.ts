import { getSupabaseServerClient } from "@/lib/supabaseServer";

interface RsvpPayload {
  fullName?: unknown;
  attending?: unknown;
  liquorCount?: unknown;
  message?: unknown;
  submittedAt?: unknown;
}

export async function POST(request: Request) {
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

  const supabase = getSupabaseServerClient();
  const webhookUrl = process.env.RSVP_WEBHOOK_URL?.trim();

  if (!supabase && !webhookUrl) {
    return Response.json({ ok: true, mode: "local", data: sanitized });
  }

  if (supabase) {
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

  return Response.json({
    ok: true,
    mode: supabase ? "supabase" : "webhook",
    data: sanitized,
  });
}
