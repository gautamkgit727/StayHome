import { NextResponse } from "next/server";
import { createSessionToken, getDashboardHome, setAuthCookie } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { isDatabaseConfigured } from "@/lib/db";
import { readRequestData } from "@/lib/request-data";
import { getUserByEmail } from "@/lib/site-data";
import { getUserByEmail as getMockUserByEmail } from "@/lib/mock-data";

export async function POST(request) {
  const data = await readRequestData(request);
  const email = String(data.email || "").trim();
  const password = String(data.password || "").trim();
  const redirectTo = String(data.redirectTo || "").trim();

  let user = null;
  let isValidPassword = false;

  if (isDatabaseConfigured()) {
    user = await getUserByEmail(email, { includePasswordHash: true });
    isValidPassword = Boolean(user?.passwordHash && verifyPassword(password, user.passwordHash));
  } else {
    user = getMockUserByEmail(email);
    isValidPassword = Boolean(user && user.password === password);
  }

  if (!user || !isValidPassword || user.status !== "active") {
    const url = new URL("/login?error=invalid", request.url);
    return NextResponse.redirect(url);
  }

  const token = createSessionToken(user);
  const target = redirectTo || getDashboardHome(user);
  const response = NextResponse.redirect(new URL(target, request.url));
  return setAuthCookie(response, token);
}
