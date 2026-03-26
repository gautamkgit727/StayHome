import { NextResponse } from "next/server";

export async function POST(request) {
  const formData = await request.formData();
  const redirectTo = String(formData.get("redirectTo") || "/").trim();
  const destination = redirectTo.includes("?") ? `${redirectTo}&submitted=1` : `${redirectTo}?submitted=1`;
  return NextResponse.redirect(new URL(destination, request.url));
}
