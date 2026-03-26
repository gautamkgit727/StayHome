import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserById } from "@/lib/site-data";

const SESSION_COOKIE = "stayhome_session";

function encodeSession(session) {
  return Buffer.from(JSON.stringify(session)).toString("base64url");
}

function decodeSession(value) {
  try {
    return JSON.parse(Buffer.from(value, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

async function getSession() {
  const cookieStore = await cookies();
  const raw = cookieStore.get(SESSION_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  const parsed = decodeSession(raw);
  if (!parsed) {
    return null;
  }

  const storedUser = getUserById(parsed.id);
  if (storedUser) {
    return {
      id: storedUser.id,
      name: storedUser.name,
      email: storedUser.email,
      role: storedUser.role,
      status: storedUser.status,
      phone: storedUser.phone,
    };
  }

  return parsed;
}

function getDashboardHome(session) {
  if (!session) {
    return "/login";
  }

  return session.role === "admin" ? "/admin" : "/dashboard";
}

async function requireRole(roles, redirectTo = "/login") {
  const session = await getSession();

  if (!session) {
    redirect(redirectTo);
  }

  const allowedRoles = Array.isArray(roles) ? roles : [roles];
  if (!allowedRoles.includes(session.role)) {
    redirect(getDashboardHome(session));
  }

  return session;
}

async function redirectIfAuthenticated() {
  const session = await getSession();
  if (session) {
    redirect(getDashboardHome(session));
  }
}

export {
  SESSION_COOKIE,
  decodeSession,
  encodeSession,
  getDashboardHome,
  getSession,
  redirectIfAuthenticated,
  requireRole,
};
