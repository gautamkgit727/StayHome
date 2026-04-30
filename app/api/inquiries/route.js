import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createInquiry, getAllInquiries, getVendorInquiries } from "@/lib/site-data";
import { readRequestData } from "@/lib/request-data";

export async function GET() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }

  if (session.role === "admin") {
    const inquiries = await getAllInquiries();
    return NextResponse.json({ items: inquiries });
  }

  if (session.role === "vendor") {
    const inquiries = await getVendorInquiries(session.id);
    return NextResponse.json({ items: inquiries });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request) {
  const data = await readRequestData(request);
  const redirectTo = String(data.redirectTo || "/").trim();

  await createInquiry({
    propertySlug: String(data.propertySlug || "").trim(),
    name: String(data.name || "").trim(),
    email: String(data.email || "").trim(),
    phone: String(data.phone || "").trim(),
    message: String(data.message || "").trim(),
  });

  const destination = redirectTo.includes("?") ? `${redirectTo}&submitted=1` : `${redirectTo}?submitted=1`;

  if ((request.headers.get("content-type") || "").includes("application/json")) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.redirect(new URL(destination, request.url));
}
