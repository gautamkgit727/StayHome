import { NextResponse } from "next/server";
import { encodeSession, getDashboardHome } from "@/lib/auth";

export async function POST(request) {
  const formData = await request.formData();
  const name = String(formData.get("name") || "Guest User").trim();
  const email = String(formData.get("email") || "guest@example.com").trim();
  const role = String(formData.get("role") || "user").trim();
  const redirectTo = String(formData.get("redirectTo") || "").trim();

  const session = {
    id: `demo-${role}`,
    name,
    email,
    role: role === "vendor" ? "vendor" : "user",
    status: "active",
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
