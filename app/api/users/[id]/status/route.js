import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth";
import { getUserById, updateUserAccountStatus } from "@/lib/site-data";
import { readRequestData } from "@/lib/request-data";

function buildRedirectUrl(basePath, flag) {
  const separator = basePath.includes("?") ? "&" : "?";
  return `${basePath}${separator}${flag}=1`;
}

export async function GET(_request, { params }) {
  await requireRole("admin");
  const { id } = await params;
  const user = await getUserById(id);

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  return NextResponse.json({ user });
}

export async function PATCH(request, { params }) {
  await requireRole("admin");
  const { id } = await params;
  const data = await readRequestData(request);
  const status = String(data.status || "").trim();
  const user = await updateUserAccountStatus({ userId: id, status });

  return NextResponse.json({ ok: true, user });
}

export async function POST(request, { params }) {
  await requireRole("admin");
  const { id } = await params;
  const data = await readRequestData(request);
  const status = String(data.status || "").trim();
  const redirectTo = String(data.redirectTo || "/admin/vendors").trim();

  try {
    await updateUserAccountStatus({ userId: id, status });
    return NextResponse.redirect(new URL(buildRedirectUrl(redirectTo, "statusUpdated"), request.url), 303);
  } catch {
    return NextResponse.redirect(new URL(buildRedirectUrl(redirectTo, "error"), request.url), 303);
  }
}
