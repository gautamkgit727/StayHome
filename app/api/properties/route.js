import { NextResponse } from "next/server";

export async function POST(request) {
  const formData = await request.formData();
  const redirectTo = String(formData.get("redirectTo") || "/dashboard/properties").trim();
  const destination = redirectTo.includes("?") ? `${redirectTo}&saved=1` : `${redirectTo}?saved=1`;
  return NextResponse.redirect(new URL(destination, request.url));
}
