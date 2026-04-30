import { randomUUID } from "crypto";
import { hashPassword } from "@/lib/password";
import * as mock from "@/lib/mock-data";
import { isDatabaseConfigured, query, withTransaction } from "@/lib/db";

const priceRanges = mock.priceRanges;

const cities = mock.cities;
const propertyTypes = mock.propertyTypes;
const services = mock.services;
const workflowSteps = mock.workflowSteps;
const blogPosts = mock.blogPosts;
const testimonials = mock.testimonials;
const inquiries = mock.inquiries;

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function shortDescription(value) {
  const text = String(value || "").trim();
  if (!text) {
    return "";
  }

  return text.length > 220 ? `${text.slice(0, 217).trim()}...` : text;
}

function mapUserRow(row, options = {}) {
  if (!row) {
    return null;
  }

  const user = {
    id: row.id,
    name: row.full_name,
    email: row.email,
    role: row.role,
    status: row.account_status,
    phone: row.phone,
  };

  if (row.avatar_url) {
    user.image = row.avatar_url;
  }

  if (row.company_name) {
    user.company = row.company_name;
  }

  if (row.bio) {
    user.bio = row.bio;
  }

  if (options.includePasswordHash && row.password_hash) {
    user.passwordHash = row.password_hash;
  }

  return user;
}

function mapVendorFromPropertyRow(row) {
  if (!row.vendorName) {
    return null;
  }

  return {
    id: row.vendorId,
    name: row.vendorName,
    email: row.vendorEmail,
    phone: row.vendorPhone,
    role: "vendor",
    status: row.vendorStatus,
    image: row.vendorImage,
    company: row.vendorCompany,
    bio: row.vendorBio,
  };
}

function mapPropertyRow(row) {
  return {
    id: row.id,
    vendorId: row.vendorId,
    title: row.title,
    slug: row.slug,
    purpose: row.purpose,
    propertyType: row.propertyType,
    price: Number(row.price),
    city: row.city,
    address: row.address,
    bedrooms: Number(row.bedrooms),
    bathrooms: Number(row.bathrooms),
    area: Number(row.area || 0),
    description: row.description,
    longDescription: row.longDescription,
    featuredImage: row.featuredImage,
    status: row.status,
    contactPhone: row.contactPhone,
    contactEmail: row.contactEmail,
    featured: Boolean(row.featured),
    vendor: mapVendorFromPropertyRow(row),
  };
}

const BASE_PROPERTY_SELECT = `
  SELECT
    p.id,
    p.vendor_id AS vendorId,
    p.title,
    p.slug,
    p.purpose,
    pt.name AS propertyType,
    c.name AS city,
    p.full_address AS address,
    p.price,
    p.bedrooms,
    p.bathrooms,
    p.area_value AS area,
    p.short_description AS description,
    p.description AS longDescription,
    p.featured_image_url AS featuredImage,
    p.status,
    p.contact_phone AS contactPhone,
    p.contact_email AS contactEmail,
    p.is_featured AS featured,
    v.full_name AS vendorName,
    v.email AS vendorEmail,
    v.phone AS vendorPhone,
    v.avatar_url AS vendorImage,
    v.account_status AS vendorStatus,
    vp.company_name AS vendorCompany,
    vp.bio AS vendorBio
  FROM properties p
  INNER JOIN property_types pt ON pt.id = p.property_type_id
  INNER JOIN cities c ON c.id = p.city_id
  INNER JOIN users v ON v.id = p.vendor_id
  LEFT JOIN vendor_profiles vp ON vp.user_id = v.id
`;

async function attachPropertyRelations(properties) {
  if (!properties.length || !isDatabaseConfigured()) {
    return properties;
  }

  const ids = properties.map((property) => property.id);
  const imageRows = await query(
    `SELECT property_id AS propertyId, image_url AS imageUrl FROM property_images WHERE property_id IN (?) ORDER BY sort_order ASC, id ASC`,
    [ids]
  );
  const amenityRows = await query(
    `SELECT pa.property_id AS propertyId, a.name FROM property_amenities pa INNER JOIN amenities a ON a.id = pa.amenity_id WHERE pa.property_id IN (?) ORDER BY a.name ASC`,
    [ids]
  );

  const imagesByProperty = new Map();
  imageRows.forEach((row) => {
    const items = imagesByProperty.get(row.propertyId) || [];
    items.push(row.imageUrl);
    imagesByProperty.set(row.propertyId, items);
  });

  const amenitiesByProperty = new Map();
  amenityRows.forEach((row) => {
    const items = amenitiesByProperty.get(row.propertyId) || [];
    items.push(row.name);
    amenitiesByProperty.set(row.propertyId, items);
  });

  return properties.map((property) => ({
    ...property,
    gallery: imagesByProperty.get(property.id) || (property.featuredImage ? [property.featuredImage] : []),
    amenities: amenitiesByProperty.get(property.id) || [],
  }));
}

async function fetchPropertyRows(whereClause = "WHERE p.deleted_at IS NULL", params = [], options = {}) {
  const orderBy = options.orderBy || "ORDER BY p.created_at DESC, p.title ASC";
  const limitClause = options.limitClause || "";
  const rows = await query(`${BASE_PROPERTY_SELECT} ${whereClause} ${orderBy} ${limitClause}`, params);
  let properties = rows.map(mapPropertyRow);

  if (options.withRelations) {
    properties = await attachPropertyRelations(properties);
  }

  return properties;
}

async function getCities() {
  if (!isDatabaseConfigured()) {
    return mock.cities;
  }

  const rows = await query(`SELECT name FROM cities WHERE is_active = 1 ORDER BY name ASC`);
  return rows.map((row) => row.name);
}

async function getPropertyTypes() {
  if (!isDatabaseConfigured()) {
    return mock.propertyTypes;
  }

  const rows = await query(`SELECT name FROM property_types WHERE is_active = 1 ORDER BY name ASC`);
  return rows.map((row) => row.name);
}


async function getServices() {
  if (!isDatabaseConfigured()) {
    return mock.services;
  }

  const rows = await query(
    `SELECT icon, title, description, is_offset AS offset_value FROM services ORDER BY sort_order ASC, title ASC`
  );

  return rows.map((row) => ({
    ...row,
    offset: Boolean(row.offset_value),
  }));
}

async function getWorkflowSteps() {
  if (!isDatabaseConfigured()) {
    return mock.workflowSteps;
  }

  const rows = await query(
    `SELECT step_number AS step, title, description, is_offset AS offset_value FROM workflow_steps ORDER BY step_number ASC`
  );

  return rows.map((row) => ({
    ...row,
    offset: Boolean(row.offset_value),
  }));
}

async function getBlogPosts() {
  if (!isDatabaseConfigured()) {
    return mock.blogPosts;
  }

  return query(
    `SELECT id, image_url AS image, title, post_day AS day, post_year AS year, post_month AS month FROM blog_posts WHERE status = 'published' ORDER BY sort_order ASC, created_at DESC`
  );
}

async function getTestimonials() {
  if (!isDatabaseConfigured()) {
    return mock.testimonials;
  }

  return query(
    `SELECT id, image_url AS image, name, position FROM testimonials WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC`
  );
}

async function getUserById(id, options = {}) {
  if (!isDatabaseConfigured()) {
    const user = mock.getUserById(id);
    if (!user) {
      return null;
    }

    if (options.includePasswordHash) {
      return { ...user, passwordHash: user.password };
    }

    return user;
  }

  const rows = await query(
    `
      SELECT u.*, vp.company_name, vp.bio
      FROM users u
      LEFT JOIN vendor_profiles vp ON vp.user_id = u.id
      WHERE u.id = ? AND u.deleted_at IS NULL
      LIMIT 1
    `,
    [id]
  );

  return mapUserRow(rows[0], options);
}

async function getUserByEmail(email, options = {}) {
  if (!isDatabaseConfigured()) {
    const user = mock.getUserByEmail(email);
    if (!user) {
      return null;
    }

    if (options.includePasswordHash) {
      return { ...user, passwordHash: user.password };
    }

    return user;
  }

  const rows = await query(
    `
      SELECT u.*, vp.company_name, vp.bio
      FROM users u
      LEFT JOIN vendor_profiles vp ON vp.user_id = u.id
      WHERE LOWER(u.email) = LOWER(?) AND u.deleted_at IS NULL
      LIMIT 1
    `,
    [email]
  );

  return mapUserRow(rows[0], options);
}

async function getAllUsers() {
  if (!isDatabaseConfigured()) {
    return mock.users;
  }

  const rows = await query(
    `
      SELECT u.*, vp.company_name, vp.bio
      FROM users u
      LEFT JOIN vendor_profiles vp ON vp.user_id = u.id
      WHERE u.deleted_at IS NULL
      ORDER BY u.created_at DESC, u.full_name ASC
    `
  );

  return rows.map((row) => mapUserRow(row));
}

async function getVendorById(vendorId) {
  const user = await getUserById(vendorId);
  return user && user.role === "vendor" ? user : null;
}

async function getAgents() {
  if (!isDatabaseConfigured()) {
    return mock.getAgents();
  }

  const rows = await query(
    `
      SELECT
        u.id,
        u.full_name,
        u.email,
        u.phone,
        u.role,
        u.account_status,
        u.avatar_url,
        vp.company_name,
        vp.bio,
        COUNT(p.id) AS propertyCount
      FROM users u
      LEFT JOIN vendor_profiles vp ON vp.user_id = u.id
      LEFT JOIN properties p ON p.vendor_id = u.id AND p.deleted_at IS NULL
      WHERE u.role = 'vendor' AND u.deleted_at IS NULL
      GROUP BY u.id, u.full_name, u.email, u.phone, u.role, u.account_status, u.avatar_url, vp.company_name, vp.bio
      ORDER BY u.full_name ASC
    `
  );

  return rows.map((row) => ({
    ...mapUserRow(row),
    propertyCount: Number(row.propertyCount || 0),
  }));
}

async function getAllProperties() {
  if (!isDatabaseConfigured()) {
    return mock.getAllProperties();
  }

  return fetchPropertyRows();
}

async function getApprovedProperties() {
  if (!isDatabaseConfigured()) {
    return mock.getApprovedProperties();
  }

  return fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.status = 'approved'`);
}

async function getFeaturedProperties(limit = 5) {
  if (!isDatabaseConfigured()) {
    return mock.getFeaturedProperties(limit);
  }

  return fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.status = 'approved' AND p.is_featured = 1`, [], {
    orderBy: "ORDER BY p.featured_sort_order ASC, p.created_at DESC",
    limitClause: `LIMIT ${Number(limit)}`,
  });
}

async function getPropertyBySlug(slug) {
  if (!isDatabaseConfigured()) {
    return mock.getPropertyBySlug(slug);
  }

  const properties = await fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.slug = ?`, [slug], {
    withRelations: true,
    limitClause: "LIMIT 1",
  });

  return properties[0] || null;
}

async function getPublicPropertyBySlug(slug) {
  if (!isDatabaseConfigured()) {
    return mock.getPublicPropertyBySlug(slug);
  }

  const properties = await fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.slug = ? AND p.status = 'approved'`, [slug], {
    withRelations: true,
    limitClause: "LIMIT 1",
  });

  return properties[0] || null;
}

function matchesPriceRange(price, priceRange) {
  if (!priceRange) {
    return true;
  }

  if (priceRange.endsWith("-plus")) {
    const min = Number(priceRange.replace("-plus", ""));
    return price >= min;
  }

  const [min, max] = priceRange.split("-").map(Number);
  return price >= min && price <= max;
}

async function filterPublicProperties(filters = {}) {
  if (!isDatabaseConfigured()) {
    return mock.filterPublicProperties(filters);
  }

  const search = String(filters.search || "").trim();
  const purpose = String(filters.purpose || "").trim();
  const city = String(filters.city || "").trim();
  const propertyType = String(filters.propertyType || "").trim();
  const bedrooms = Number(filters.bedrooms || 0);
  const priceRange = String(filters.priceRange || "").trim();
  const page = Math.max(Number(filters.page || 1), 1);
  const pageSize = Number(filters.pageSize || 6);

  const whereParts = ["p.deleted_at IS NULL", "p.status = 'approved'"];
  const params = [];

  if (search) {
    whereParts.push("(p.title LIKE ? OR c.name LIKE ? OR p.full_address LIKE ?)");
    const term = `%${search}%`;
    params.push(term, term, term);
  }

  if (purpose) {
    whereParts.push("p.purpose = ?");
    params.push(purpose);
  }

  if (city) {
    whereParts.push("c.name = ?");
    params.push(city);
  }

  if (propertyType) {
    whereParts.push("pt.name = ?");
    params.push(propertyType);
  }

  if (bedrooms) {
    whereParts.push("p.bedrooms >= ?");
    params.push(bedrooms);
  }

  if (priceRange) {
    if (priceRange.endsWith("-plus")) {
      const min = Number(priceRange.replace("-plus", ""));
      whereParts.push("p.price >= ?");
      params.push(min);
    } else {
      const [min, max] = priceRange.split("-").map(Number);
      whereParts.push("p.price BETWEEN ? AND ?");
      params.push(min, max);
    }
  }

  const whereClause = `WHERE ${whereParts.join(" AND ")}`;
  const countRows = await query(
    `
      SELECT COUNT(*) AS total
      FROM properties p
      INNER JOIN property_types pt ON pt.id = p.property_type_id
      INNER JOIN cities c ON c.id = p.city_id
      ${whereClause}
    `,
    params
  );

  const total = Number(countRows[0]?.total || 0);
  const totalPages = Math.max(Math.ceil(total / pageSize), 1);
  const currentPage = Math.min(page, totalPages);
  const offset = (currentPage - 1) * pageSize;

  const items = await fetchPropertyRows(whereClause, params, {
    orderBy: "ORDER BY p.is_featured DESC, p.featured_sort_order ASC, p.created_at DESC",
    limitClause: `LIMIT ${pageSize} OFFSET ${offset}`,
  });

  return {
    items,
    total,
    totalPages,
    currentPage,
  };
}

async function getRelatedProperties(slug, limit = 3) {
  if (!isDatabaseConfigured()) {
    return mock.getRelatedProperties(slug, limit);
  }

  const property = await getPublicPropertyBySlug(slug);
  if (!property) {
    return [];
  }

  return fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.status = 'approved' AND c.name = ? AND p.slug <> ?`, [property.city, slug], {
    orderBy: "ORDER BY p.is_featured DESC, p.created_at DESC",
    limitClause: `LIMIT ${Number(limit)}`,
  });
}

async function getVendorProperties(vendorId) {
  if (!isDatabaseConfigured()) {
    return mock.getVendorProperties(vendorId);
  }

  return fetchPropertyRows(`WHERE p.deleted_at IS NULL AND p.vendor_id = ?`, [vendorId]);
}

async function getVendorInquiries(vendorId) {
  if (!isDatabaseConfigured()) {
    return mock.getVendorInquiries(vendorId);
  }

  const rows = await query(
    `
      SELECT
        i.id,
        i.property_id AS propertyId,
        i.vendor_id AS vendorId,
        i.name,
        i.email,
        i.phone,
        i.message,
        i.status,
        i.created_at AS createdAt,
        p.title AS propertyTitle,
        p.slug AS propertySlug
      FROM inquiries i
      LEFT JOIN properties p ON p.id = i.property_id
      WHERE i.vendor_id = ?
      ORDER BY i.created_at DESC
    `,
    [vendorId]
  );

  return rows.map((row) => ({
    id: row.id,
    propertyId: row.propertyId,
    vendorId: row.vendorId,
    name: row.name,
    email: row.email,
    phone: row.phone,
    message: row.message,
    status: row.status,
    createdAt: row.createdAt,
    property: row.propertyTitle
      ? {
          id: row.propertyId,
          title: row.propertyTitle,
          slug: row.propertySlug,
        }
      : null,
  }));
}

async function getAllInquiries(filters = {}) {
  if (!isDatabaseConfigured()) {
    const properties = mock.getAllProperties();
    return mock.inquiries.map((inquiry) => ({
      ...inquiry,
      property: properties.find((property) => property.id === inquiry.propertyId) || null,
      vendor: mock.getVendorById(inquiry.vendorId),
    }));
  }

  const whereParts = ["1 = 1"];
  const params = [];

  if (filters.propertySlug) {
    whereParts.push("p.slug = ?");
    params.push(filters.propertySlug);
  }

  if (filters.vendorId) {
    whereParts.push("i.vendor_id = ?");
    params.push(filters.vendorId);
  }

  const rows = await query(
    `
      SELECT
        i.id,
        i.property_id AS propertyId,
        i.vendor_id AS vendorId,
        i.name,
        i.email,
        i.phone,
        i.message,
        i.status,
        i.created_at AS createdAt,
        p.title AS propertyTitle,
        p.slug AS propertySlug,
        v.full_name AS vendorName,
        vp.company_name AS vendorCompany
      FROM inquiries i
      LEFT JOIN properties p ON p.id = i.property_id
      LEFT JOIN users v ON v.id = i.vendor_id
      LEFT JOIN vendor_profiles vp ON vp.user_id = v.id
      WHERE ${whereParts.join(" AND ")}
      ORDER BY i.created_at DESC
    `,
    params
  );

  return rows.map((row) => ({
    id: row.id,
    propertyId: row.propertyId,
    vendorId: row.vendorId,
    name: row.name,
    email: row.email,
    phone: row.phone,
    message: row.message,
    status: row.status,
    createdAt: row.createdAt,
    property: row.propertyTitle
      ? {
          id: row.propertyId,
          title: row.propertyTitle,
          slug: row.propertySlug,
        }
      : null,
    vendor: row.vendorName
      ? {
          id: row.vendorId,
          name: row.vendorName,
          company: row.vendorCompany,
        }
      : null,
  }));
}

async function getAdminStats() {
  if (!isDatabaseConfigured()) {
    return mock.getAdminStats();
  }

  const rows = await query(
    `
      SELECT
        (SELECT COUNT(*) FROM users WHERE role = 'vendor' AND deleted_at IS NULL) AS totalVendors,
        (SELECT COUNT(*) FROM users WHERE role = 'user' AND deleted_at IS NULL) AS totalUsers,
        (SELECT COUNT(*) FROM properties WHERE deleted_at IS NULL) AS totalProperties,
        (SELECT COUNT(*) FROM properties WHERE status = 'pending' AND deleted_at IS NULL) AS pendingProperties,
        (SELECT COUNT(*) FROM properties WHERE status = 'approved' AND deleted_at IS NULL) AS approvedProperties,
        (SELECT COUNT(*) FROM properties WHERE status = 'rejected' AND deleted_at IS NULL) AS rejectedProperties,
        (SELECT COUNT(*) FROM inquiries) AS totalInquiries
    `
  );

  return rows[0];
}

async function getVendorStats(vendorId) {
  if (!isDatabaseConfigured()) {
    return mock.getVendorStats(vendorId);
  }

  const rows = await query(
    `
      SELECT
        (SELECT COUNT(*) FROM properties WHERE vendor_id = ? AND deleted_at IS NULL) AS totalProperties,
        (SELECT COUNT(*) FROM properties WHERE vendor_id = ? AND status = 'pending' AND deleted_at IS NULL) AS pendingProperties,
        (SELECT COUNT(*) FROM properties WHERE vendor_id = ? AND status = 'approved' AND deleted_at IS NULL) AS approvedProperties,
        (SELECT COUNT(*) FROM properties WHERE vendor_id = ? AND status = 'rejected' AND deleted_at IS NULL) AS rejectedProperties,
        (SELECT COUNT(*) FROM inquiries WHERE vendor_id = ?) AS totalInquiries
    `,
    [vendorId, vendorId, vendorId, vendorId, vendorId]
  );

  return rows[0];
}

async function createUser({ name, email, phone, password, role = "user", company = null }) {
  if (!isDatabaseConfigured()) {
    const existingUser = mock.getUserByEmail(email);
    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    return {
      id: `demo-${role}-${slugify(name || email)}`,
      name,
      email,
      phone,
      role: role === "vendor" ? "vendor" : "user",
      status: role === "vendor" ? "pending" : "active",
      company,
    };
  }

  return withTransaction(async (connection) => {
    const normalizedRole = role === "vendor" ? "vendor" : "user";
    const existingUser = await getUserByEmail(email);

    if (existingUser) {
      throw new Error("An account with this email already exists.");
    }

    const accountStatus = normalizedRole === "vendor" ? "pending" : "active";
    const passwordHash = hashPassword(password);
    const [result] = await connection.execute(
      `
        INSERT INTO users (role, account_status, full_name, email, phone, password_hash)
        VALUES (?, ?, ?, ?, ?, ?)
      `,
      [normalizedRole, accountStatus, name, email, phone, passwordHash]
    );
    const id = result.insertId;

    if (normalizedRole === "vendor") {
      await connection.execute(
        `
          INSERT INTO vendor_profiles (user_id, company_name, slug, bio)
          VALUES (?, ?, ?, ?)
        `,
        [id, company || `${name} Realty`, slugify(company || name), null]
      );
    }

    return getUserById(id);
  });
}

async function createInquiry({ propertySlug = "", name, email, phone, message }) {
  if (!isDatabaseConfigured()) {
    return {
      id: `inq-${randomUUID().slice(0, 8)}`,
      propertySlug,
      name,
      email,
      phone,
      message,
      status: "new",
    };
  }

  let property = null;
  if (propertySlug) {
    property = await getPropertyBySlug(propertySlug);
  }

  const result = await query(
    `
      INSERT INTO inquiries (property_id, vendor_id, inquiry_type, status, name, email, phone, message)
      VALUES (?, ?, 'property', 'new', ?, ?, ?, ?)
    `,
    [property?.id || null, property?.vendorId || null, name, email, phone, message]
  );

  return { id: result.insertId, propertyId: property?.id || null, vendorId: property?.vendorId || null };
}

async function ensureCity(connection, cityName) {
  const slug = slugify(cityName);
  const [existingRows] = await connection.query(
    `SELECT id FROM cities WHERE slug = ? LIMIT 1`,
    [slug]
  );

  if (existingRows[0]) {
    return existingRows[0].id;
  }

  const [result] = await connection.execute(
    `INSERT INTO cities (name, slug) VALUES (?, ?)`,
    [cityName, slug]
  );

  return result.insertId;
}

async function ensurePropertyType(connection, propertyType) {
  const slug = slugify(propertyType);
  const [existingRows] = await connection.query(
    `SELECT id FROM property_types WHERE slug = ? LIMIT 1`,
    [slug]
  );

  if (existingRows[0]) {
    return existingRows[0].id;
  }

  const [result] = await connection.execute(
    `INSERT INTO property_types (name, slug) VALUES (?, ?)`,
    [propertyType, slug]
  );

  return result.insertId;
}

async function ensureAmenities(connection, amenityNames) {
  const ids = [];

  for (const amenityName of amenityNames) {
    const slug = slugify(amenityName);
    const [existingRows] = await connection.query(
      `SELECT id FROM amenities WHERE slug = ? LIMIT 1`,
      [slug]
    );

    if (existingRows[0]) {
      ids.push(existingRows[0].id);
      continue;
    }

    const [result] = await connection.execute(
      `INSERT INTO amenities (name, slug) VALUES (?, ?)`,
      [amenityName, slug]
    );

    ids.push(result.insertId);
  }

  return ids;
}

async function getExistingPropertyMeta(connection, slug) {
  const [rows] = await connection.query(
    `SELECT id, vendor_id AS vendorId, status FROM properties WHERE slug = ? AND deleted_at IS NULL LIMIT 1`,
    [slug]
  );
  return rows[0] || null;
}

async function generateUniquePropertySlug(connection, candidate, existingId = null) {
  const base = slugify(candidate) || `property-${randomUUID().slice(0, 8)}`;
  let current = base;
  let counter = 1;

  while (true) {
    const [rows] = await connection.query(
      `SELECT id FROM properties WHERE slug = ? AND deleted_at IS NULL LIMIT 1`,
      [current]
    );

    if (!rows[0] || rows[0].id === existingId) {
      return current;
    }

    counter += 1;
    current = `${base}-${counter}`;
  }
}

async function savePropertyDraft({ mode, propertySlug, session, values }) {
  if (!isDatabaseConfigured()) {
    return {
      slug: values.slug || slugify(values.title),
      status: "pending",
    };
  }

  return withTransaction(async (connection) => {
    const existing = mode === "edit" ? await getExistingPropertyMeta(connection, propertySlug) : null;

    if (mode === "edit" && !existing) {
      throw new Error("Property not found.");
    }

    if (session.role === "vendor" && existing && Number(existing.vendorId) !== Number(session.id)) {
      throw new Error("You can only edit your own property.");
    }

    const vendorId = session.role === "vendor" ? Number(session.id) : Number(existing?.vendorId || session.id);
    const cityId = await ensureCity(connection, values.city);
    const propertyTypeId = await ensurePropertyType(connection, values.propertyType);
    const amenityNames = values.amenities.filter(Boolean);
    const amenityIds = await ensureAmenities(connection, amenityNames);
    const galleryImages = values.galleryImages.filter(Boolean);
    const slug = await generateUniquePropertySlug(connection, values.slug || values.title, existing?.id || null);
    const status = session.role === "vendor" ? "pending" : existing?.status || "pending";
    let propertyId = existing?.id || null;
    const now = new Date();

    if (existing) {
      await connection.execute(
        `
          UPDATE properties
          SET
            title = ?,
            slug = ?,
            purpose = ?,
            property_type_id = ?,
            city_id = ?,
            full_address = ?,
            price = ?,
            bedrooms = ?,
            bathrooms = ?,
            area_value = ?,
            short_description = ?,
            description = ?,
            featured_image_url = ?,
            contact_phone = ?,
            contact_email = ?,
            status = ?,
            reviewed_by = ?,
            reviewed_at = ?,
            approved_at = ?,
            rejected_at = ?,
            published_at = CASE WHEN ? = 'approved' THEN COALESCE(published_at, NOW()) ELSE published_at END
          WHERE id = ?
        `,
        [
          values.title,
          slug,
          values.purpose,
          propertyTypeId,
          cityId,
          values.address,
          values.price,
          values.bedrooms,
          values.bathrooms,
          values.area,
          shortDescription(values.description),
          values.description,
          values.featuredImage,
          values.contactPhone,
          values.contactEmail,
          status,
          session.role === "admin" ? Number(session.id) : null,
          session.role === "admin" ? now : null,
          status === "approved" ? now : null,
          status === "rejected" ? now : null,
          status,
          propertyId,
        ]
      );

      await connection.execute(`DELETE FROM property_images WHERE property_id = ?`, [propertyId]);
      await connection.execute(`DELETE FROM property_amenities WHERE property_id = ?`, [propertyId]);

      if (session.role === "vendor" && existing.status !== "pending") {
        await connection.execute(
          `INSERT INTO property_status_history (property_id, from_status, to_status, changed_by, notes) VALUES (?, ?, 'pending', ?, ?)`,
          [propertyId, existing.status, Number(session.id), "Vendor updated property and sent it back for review"]
        );
      }
    } else {
      const [result] = await connection.execute(
        `
          INSERT INTO properties (
            vendor_id, title, slug, purpose, property_type_id, city_id, full_address, price,
            bedrooms, bathrooms, area_value, area_unit, short_description, description,
            featured_image_url, contact_phone, contact_email, status, is_featured
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'sqft', ?, ?, ?, ?, ?, 'pending', 0)
        `,
        [
          vendorId,
          values.title,
          slug,
          values.purpose,
          propertyTypeId,
          cityId,
          values.address,
          values.price,
          values.bedrooms,
          values.bathrooms,
          values.area,
          shortDescription(values.description),
          values.description,
          values.featuredImage,
          values.contactPhone,
          values.contactEmail,
        ]
      );

      propertyId = result.insertId;

      await connection.execute(
        `INSERT INTO property_status_history (property_id, from_status, to_status, changed_by, notes) VALUES (?, NULL, 'pending', ?, ?)`,
        [propertyId, Number(session.id), "Property created by vendor and submitted for approval"]
      );
    }

    for (let index = 0; index < galleryImages.length; index += 1) {
      await connection.execute(
        `INSERT INTO property_images (property_id, image_url, alt_text, image_type, sort_order) VALUES (?, ?, ?, 'gallery', ?)`,
        [propertyId, galleryImages[index], values.title, index + 1]
      );
    }

    for (const amenityId of amenityIds) {
      await connection.execute(
        `INSERT INTO property_amenities (property_id, amenity_id) VALUES (?, ?)`,
        [propertyId, amenityId]
      );
    }

    return { id: propertyId, slug, status };
  });
}

async function deletePropertyBySlug({ slug, session }) {
  if (!isDatabaseConfigured()) {
    return true;
  }

  return withTransaction(async (connection) => {
    const property = await getExistingPropertyMeta(connection, slug);

    if (!property) {
      throw new Error("Property not found.");
    }

    if (session.role === "vendor" && property.vendorId !== session.id) {
      throw new Error("You can only delete your own property.");
    }

    await connection.execute(`UPDATE properties SET deleted_at = NOW() WHERE id = ?`, [property.id]);
    return true;
  });
}

async function updatePropertyStatus({ slug, status, adminId, notes = null }) {
  if (!isDatabaseConfigured()) {
    return { slug, status };
  }

  return withTransaction(async (connection) => {
    const property = await getExistingPropertyMeta(connection, slug);

    if (!property) {
      throw new Error("Property not found.");
    }

    const now = new Date();
    await connection.execute(
      `
        UPDATE properties
        SET status = ?, reviewed_by = ?, reviewed_at = ?, approved_at = ?, rejected_at = ?, published_at = ?
        WHERE id = ?
      `,
      [
        status,
        adminId,
        now,
        status === "approved" ? now : null,
        status === "rejected" ? now : null,
        status === "approved" ? now : null,
        property.id,
      ]
    );

    await connection.execute(
      `INSERT INTO property_status_history (property_id, from_status, to_status, changed_by, notes) VALUES (?, ?, ?, ?, ?)`,
      [property.id, property.status, status, adminId, notes]
    );

    return { id: property.id, slug, status };
  });
}

async function updateUserAccountStatus({ userId, status }) {
  const allowedStatuses = ["pending", "active", "inactive", "blocked"];

  if (!allowedStatuses.includes(status)) {
    throw new Error("Invalid account status.");
  }

  if (!isDatabaseConfigured()) {
    const user = await getUserById(userId);
    if (!user) {
      throw new Error("User not found.");
    }

    return { ...user, status };
  }

  const result = await query(
    `
      UPDATE users
      SET account_status = ?, updated_at = NOW()
      WHERE id = ? AND deleted_at IS NULL
    `,
    [status, userId]
  );

  if (result.affectedRows === 0) {
    throw new Error("User not found.");
  }

  return getUserById(userId);
}

export {
  blogPosts,
  cities,
  inquiries,
  priceRanges,
  propertyTypes,
  services,
  testimonials,
  workflowSteps,
  createInquiry,
  createUser,
  deletePropertyBySlug,
  filterPublicProperties,
  getAdminStats,
  getAgents,
  getAllInquiries,
  getAllProperties,
  getAllUsers,
  getApprovedProperties,
  getBlogPosts,
  getCities,
  getFeaturedProperties,
  getPropertyBySlug,
  getPropertyTypes,
  getPublicPropertyBySlug,
  getRelatedProperties,
  getServices,
  getTestimonials,
  getUserByEmail,
  getUserById,
  getVendorById,
  getVendorInquiries,
  getVendorProperties,
  getVendorStats,
  getWorkflowSteps,
  matchesPriceRange,
  savePropertyDraft,
  slugify,
  updatePropertyStatus,
  updateUserAccountStatus,
};






