import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import {
  createSessionToken,
  SESSION_COOKIE_NAME,
  SESSION_COOKIE_MAX_AGE,
  isLoginRateLimited,
  recordLoginFailure,
  clearLoginFailures,
} from "@/lib/auth";

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  if (isLoginRateLimited(ip)) {
    return NextResponse.json(
      { error: "Prea multe încercări. Reîncercați mai târziu." },
      { status: 429 }
    );
  }

  let body: { username?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Cerere invalidă." }, { status: 400 });
  }

  const { username, password } = body;
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

  if (!adminUsername || !adminPasswordHash) {
    console.error("ADMIN_USERNAME / ADMIN_PASSWORD_HASH not configured");
    return NextResponse.json(
      { error: "Autentificarea nu este configurată pe server." },
      { status: 500 }
    );
  }

  // Always run bcrypt.compare when a password string was provided so the
  // response time doesn't leak whether the username was correct.
  const usernameMatches = typeof username === "string" && username === adminUsername;
  const passwordMatches =
    typeof password === "string"
      ? await bcrypt.compare(password, adminPasswordHash)
      : false;

  if (!usernameMatches || !passwordMatches) {
    recordLoginFailure(ip);
    return NextResponse.json(
      { error: "Utilizator sau parolă incorectă." },
      { status: 401 }
    );
  }

  clearLoginFailures(ip);
  const token = await createSessionToken(adminUsername);

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_COOKIE_MAX_AGE,
  });
  return response;
}
