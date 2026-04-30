import { NextResponse } from "next/server";
import { clearAuthCookie } from "@/lib/auth";

export async function POST(request) {
  const response = NextResponse.redirect(new URL("/", request.url));
  return clearAuthCookie(response);
}
