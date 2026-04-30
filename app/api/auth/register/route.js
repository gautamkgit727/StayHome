import { NextResponse } from "next/server";
import { createSessionToken, getDashboardHome, setAuthCookie } from "@/lib/auth";
import { readRequestData } from "@/lib/request-data";
import { createUser } from "@/lib/site-data";

export async function POST(request) {
  const data = await readRequestData(request);
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim();
  const phone = String(data.phone || "").trim();
  const password = String(data.password || "").trim();
  const role = String(data.role || "user").trim();
  const company = String(data.company || "").trim() || null;
  const redirectTo = String(data.redirectTo || "").trim();

  try {
    const user = await createUser({ name, email, phone, password, role, company });

    if (user.status === "active") {
      const target = redirectTo || getDashboardHome(user);
      const response = NextResponse.redirect(new URL(target, request.url));
      return setAuthCookie(response, createSessionToken(user));
    }

    return NextResponse.redirect(new URL("/register?created=pending", request.url));
  } catch (error) {
    const reason = error?.message?.toLowerCase().includes("exists") ? "exists" : "failed";
    return NextResponse.redirect(new URL(`/register?error=${reason}`, request.url));
  }
}
