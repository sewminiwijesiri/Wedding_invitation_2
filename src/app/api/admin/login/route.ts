import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminAuthenticated,
  isAdminPasswordConfigured,
  verifyAdminPassword,
} from "@/lib/adminAuth";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return Response.json({ authenticated });
}

export async function POST(request: Request) {
  if (!isAdminPasswordConfigured()) {
    return Response.json(
      { error: "ADMIN_PASSWORD is not configured in .env.local." },
      { status: 503 }
    );
  }

  let body: { password?: unknown };
  try {
    body = (await request.json()) as { password?: unknown };
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }

  const password =
    typeof body.password === "string" ? body.password.trim() : "";

  if (!password || !verifyAdminPassword(password)) {
    return Response.json({ error: "Incorrect passcode" }, { status: 401 });
  }

  const token = createAdminSessionToken();
  if (!token) {
    return Response.json(
      { error: "Unable to create admin session" },
      { status: 500 }
    );
  }

  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isHttps =
    forwardedProto === "https" || new URL(request.url).protocol === "https:";

  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE_NAME, token, getAdminCookieOptions(isHttps));

  return Response.json({ ok: true });
}

export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
  return Response.json({ ok: true });
}
