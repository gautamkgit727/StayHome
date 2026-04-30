import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { deletePropertyBySlug, getPropertyBySlug } from "@/lib/site-data";
import { readRequestData } from "@/lib/request-data";

function buildRedirectUrl(basePath, flag) {
  const separator = basePath.includes("?") ? "&" : "?";
  return `${basePath}${separator}${flag}=1`;
}

export async function GET(_request, { params }) {
  await requireRole(["vendor", "admin"]);
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return NextResponse.json({ error: "Property not found" }, { status: 404 });
  }

  return NextResponse.json({ property });
}

export async function DELETE(_request, { params }) {
  const session = await requireRole(["vendor", "admin"]);
  const { slug } = await params;

  await deletePropertyBySlug({ slug, session });
  return NextResponse.json({ ok: true });
}

export async function POST(request, { params }) {
  const session = await requireRole(["vendor", "admin"]);
  const { slug } = await params;
  const data = await readRequestData(request);
  const intent = String(data.intent || "delete").trim();
  const redirectTo = String(data.redirectTo || (session.role === "admin" ? "/admin/properties" : "/dashboard/properties")).trim();

  if (intent !== "delete") {
    return NextResponse.json({ error: "Unsupported property action" }, { status: 400 });
  }

  await deletePropertyBySlug({ slug, session });

  if ((request.headers.get("content-type") || "").includes("application/json")) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.redirect(new URL(buildRedirectUrl(redirectTo, "deleted"), request.url), 303);
}
