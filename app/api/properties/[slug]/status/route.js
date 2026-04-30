import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { getPropertyBySlug, updatePropertyStatus } from "@/lib/site-data";
import { readRequestData } from "@/lib/request-data";

function buildRedirectUrl(basePath, flag) {
  const separator = basePath.includes("?") ? "&" : "?";
  return `${basePath}${separator}${flag}=1`;
}

export async function GET(_request, { params }) {
  await requireRole("admin");
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  return NextResponse.json({ property });
}

export async function PATCH(request, { params }) {
  const session = await requireRole("admin");
  const { slug } = await params;
  const data = await readRequestData(request);
  const status = String(data.status || "").trim();
  const notes = String(data.notes || "").trim() || null;

  if (!["pending", "approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const result = await updatePropertyStatus({ slug, status, adminId: session.id, notes });
  return NextResponse.json({ ok: true, property: result });
}

export async function POST(request, { params }) {
  const session = await requireRole("admin");
  const { slug } = await params;
  const data = await readRequestData(request);
  const status = String(data.status || "").trim();
  const notes = String(data.notes || "").trim() || null;
  const redirectTo = String(data.redirectTo || "/admin/properties").trim();

  if (!["pending", "approved", "rejected"].includes(status)) {
    return NextResponse.redirect(new URL(buildRedirectUrl(redirectTo, "error"), request.url), 303);
  }

  await updatePropertyStatus({ slug, status, adminId: session.id, notes });
  return NextResponse.redirect(new URL(buildRedirectUrl(redirectTo, "statusUpdated"), request.url), 303);
}
