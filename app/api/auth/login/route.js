import { NextResponse } from "next/server";
import { encodeSession, getDashboardHome } from "@/lib/auth";
import { getUserByEmail } from "@/lib/site-data";

export async function POST(request) {
  const formData = await request.formData();
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "").trim();
  const redirectTo = String(formData.get("redirectTo") || "").trim();

  const user = getUserByEmail(email);
  if (!user || user.password !== password) {
    const url = new URL("/login?error=invalid", request.url);
    return NextResponse.redirect(url);
  }

  const session = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  };

  const target = redirectTo || getDashboardHome(session);
  const response = NextResponse.redirect(new URL(target, request.url));
  response.cookies.set("stayhome_session", encodeSession(session), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  return response;
}
