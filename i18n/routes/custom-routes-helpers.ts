import { jwtDecode } from "jwt-decode";
import { publicRoutes } from "./public-routes";

export function stripLocale(pathname: string, locales: string[] = ["es", "en"]): string {
  /** Quita el prefijo de locale y normaliza la raíz a "/" */
  const re = new RegExp(`^/(?:${locales.join("|")})(?=/|$)`, "i");
  const stripped = pathname.replace(re, "");
  return stripped === "" ? "/" : stripped;
}

export function isPublicRoute(pathname: string, locales: string[] = ["es", "en"]): boolean {
  /** Verifica si la ruta (sin locale) está en la allowlist pública */
  const cleanPath = stripLocale(pathname, locales);
  return publicRoutes.some((r) => cleanPath === r || cleanPath.startsWith(`${r}/`));
}

export function getLocaleFromPath(
  pathname: string,
  locales: string[] = ["es", "en"],
  def: string = "es"
): string {
  /** Extrae el locale del pathname o devuelve el default */
  const m = pathname.match(/^\/([a-zA-Z-]+)(?:\/|$)/);
  const loc = m?.[1] ?? "";
  return locales.includes(loc) ? loc : def;
}

export function buildCleanNext(u: URL): string {
  /** Devuelve la ruta original limpiando parámetros de control (login/next) */
  const params = new URLSearchParams(u.search);
  params.delete("login");
  params.delete("next");
  const clean = params.toString();
  return u.pathname + (clean ? `?${clean}` : "");
}

type JwtPayloadBase = { exp?: number; [k: string]: unknown };

export function isJwtExpired(token: string): boolean {
  /** Lee `exp` del JWT (sin validar firma) y determina si expiró */
  try {
    const payload = jwtDecode<JwtPayloadBase>(token);
    if (!payload?.exp || typeof payload.exp !== "number") return true;
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
}

