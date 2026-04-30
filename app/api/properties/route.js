import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { NextResponse } from "next/server";
import path from "path";
import { requireRole } from "@/lib/auth";
import { deletePropertyBySlug, filterPublicProperties, savePropertyDraft } from "@/lib/site-data";
import { readRequestData } from "@/lib/request-data";

export const runtime = "nodejs";

function parseListFilters(url) {
  const { searchParams } = new URL(url);
  return Object.fromEntries(searchParams.entries());
}

function normalizeListPayload(result) {
  return {
    ...result,
    items: result.items,
  };
}

function normalizeListInput(value) {
  if (Array.isArray(value)) {
    return value
      .flatMap((item) => String(item || "").split(","))
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return String(value || "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function getFormValue(formData, key) {
  return String(formData.get(key) || "").trim();
}

function isFileLike(value) {
  return Boolean(
    value &&
      typeof value === "object" &&
      typeof value.name === "string" &&
      typeof value.arrayBuffer === "function" &&
      typeof value.size === "number"
  );
}

function sanitizeSegment(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function resolveExtension(file) {
  const extension = path.extname(file.name || "").toLowerCase();
  return extension && extension.length <= 10 ? extension : ".bin";
}

async function saveUploadedFile(file, { folder = "properties", prefix = "upload" } = {}) {
  if (!isFileLike(file) || file.size === 0) {
    return "";
  }

  const safePrefix = sanitizeSegment(prefix) || "upload";
  const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
  const fileName = `${safePrefix}-${Date.now()}-${randomUUID().slice(0, 8)}${resolveExtension(file)}`;

  await mkdir(uploadDir, { recursive: true });
  await writeFile(path.join(uploadDir, fileName), Buffer.from(await file.arrayBuffer()));

  return `/uploads/${folder}/${fileName}`;
}

async function saveUploadedFiles(files, options = {}) {
  const uploadedUrls = [];

  for (const file of files || []) {
    const uploadedUrl = await saveUploadedFile(file, options);

    if (uploadedUrl) {
      uploadedUrls.push(uploadedUrl);
    }
  }

  return uploadedUrls;
}

async function parsePropertySubmission(request) {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    const data = await request.json();

    return {
      redirectTo: String(data.redirectTo || "/dashboard/properties").trim(),
      mode: String(data.mode || "create"),
      propertySlug: String(data.propertySlug || "").trim(),
      values: {
        title: String(data.title || "").trim(),
        slug: String(data.slug || "").trim(),
        purpose: String(data.purpose || "sale").trim(),
        propertyType: String(data.propertyType || "").trim(),
        price: Number(data.price || 0),
        city: String(data.city || "").trim(),
        address: String(data.address || "").trim(),
        bedrooms: Number(data.bedrooms || 0),
        bathrooms: Number(data.bathrooms || 0),
        area: Number(data.area || 0),
        description: String(data.description || "").trim(),
        amenities: normalizeListInput(data.amenities),
        featuredImage: String(data.featuredImage || "").trim(),
        galleryImages: normalizeListInput(data.galleryImages),
        contactPhone: String(data.contactPhone || "").trim(),
        contactEmail: String(data.contactEmail || "").trim(),
      },
    };
  }

  const formData = await request.formData();
  const title = getFormValue(formData, "title");
  const uploadedFeaturedImage = await saveUploadedFile(formData.get("featuredImageFile"), {
    folder: "properties/featured",
    prefix: title || "featured-image",
  });
  const uploadedGalleryImages = await saveUploadedFiles(formData.getAll("galleryImageFiles"), {
    folder: "properties/gallery",
    prefix: title || "gallery-image",
  });
  const existingGalleryImages = normalizeListInput(formData.getAll("existingGalleryImages"));
  const manualGalleryImages = normalizeListInput(formData.getAll("galleryImages"));

  return {
    redirectTo: getFormValue(formData, "redirectTo") || "/dashboard/properties",
    mode: getFormValue(formData, "mode") || "create",
    propertySlug: getFormValue(formData, "propertySlug"),
    values: {
      title,
      slug: getFormValue(formData, "slug"),
      purpose: getFormValue(formData, "purpose") || "sale",
      propertyType: getFormValue(formData, "propertyType"),
      price: Number(formData.get("price") || 0),
      city: getFormValue(formData, "city"),
      address: getFormValue(formData, "address"),
      bedrooms: Number(formData.get("bedrooms") || 0),
      bathrooms: Number(formData.get("bathrooms") || 0),
      area: Number(formData.get("area") || 0),
      description: getFormValue(formData, "description"),
      amenities: normalizeListInput(formData.getAll("amenities")),
      featuredImage:
        uploadedFeaturedImage || getFormValue(formData, "existingFeaturedImage") || getFormValue(formData, "featuredImage"),
      galleryImages: uploadedGalleryImages.length
        ? uploadedGalleryImages
        : existingGalleryImages.length
          ? existingGalleryImages
          : manualGalleryImages,
      contactPhone: getFormValue(formData, "contactPhone"),
      contactEmail: getFormValue(formData, "contactEmail"),
    },
  };
}

export async function GET(request) {
  const filters = parseListFilters(request.url);
  const result = await filterPublicProperties(filters);
  return NextResponse.json(normalizeListPayload(result));
}

export async function POST(request) {
  const session = await requireRole(["vendor", "admin"]);
  const { redirectTo, mode, propertySlug, values } = await parsePropertySubmission(request);
  const isJsonRequest = (request.headers.get("content-type") || "").includes("application/json");

  try {
    const result = await savePropertyDraft({
      mode,
      propertySlug,
      session,
      values,
    });

    const destination = redirectTo.includes("?") ? `${redirectTo}&saved=1` : `${redirectTo}?saved=1`;

    if (isJsonRequest) {
      return NextResponse.json({ ok: true, property: result });
    }

    return NextResponse.redirect(new URL(destination, request.url), 303);
  } catch (error) {
    console.error("Property save failed", error);

    if (isJsonRequest) {
      return NextResponse.json({ error: "Property save failed" }, { status: 500 });
    }

    const destination = redirectTo.includes("?") ? `${redirectTo}&error=1` : `${redirectTo}?error=1`;
    return NextResponse.redirect(new URL(destination, request.url), 303);
  }
}

export async function DELETE(request) {
  const session = await requireRole(["vendor", "admin"]);
  const data = await readRequestData(request);
  const slug = String(data.slug || data.propertySlug || "").trim();

  await deletePropertyBySlug({ slug, session });
  return NextResponse.json({ ok: true });
}
