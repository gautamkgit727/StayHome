import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signJwt, verifyJwt } from "@/lib/jwt";
import { getUserById } from "@/lib/site-data";

const AUTH_COOKIE = "stayhome_token";

function getDashboardHome(session) {
  if (!session) {
    return "/login";
  }

  if (session.role === "admin") {
    return "/admin";
  }

  if (session.role === "vendor") {
    return "/dashboard";
  }

  return "/";
}

function createSessionToken(user) {
  return signJwt({
    sub: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
    status: user.status,
  });
}

function getAuthCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: Number(process.env.JWT_EXPIRES_IN || 60 * 60 * 24 * 7),
  };
}

function setAuthCookie(response, token) {
  response.cookies.set(AUTH_COOKIE, token, getAuthCookieOptions());
  return response;
}

function clearAuthCookie(response) {
  response.cookies.set(AUTH_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}

async function getSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;
  const payload = verifyJwt(token);

  if (!payload?.sub) {
    return null;
  }

  const user = await getUserById(payload.sub);
  if (user) {
    return user;
  }

  return {
    id: payload.sub,
    name: payload.name,
    email: payload.email,
    role: payload.role,
    status: payload.status,
  };
}

async function requireRole(roles, redirectTo = "/login") {
  const session = await getSession();

  if (!session || session.status !== "active") {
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
  if (session && session.status === "active") {
    redirect(getDashboardHome(session));
  }
}

export {
  AUTH_COOKIE,
  clearAuthCookie,
  createSessionToken,
  getAuthCookieOptions,
  getDashboardHome,
  getSession,
  redirectIfAuthenticated,
  requireRole,
  setAuthCookie,
};
