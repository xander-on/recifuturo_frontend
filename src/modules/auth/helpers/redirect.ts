export const DEFAULT_AUTH_REDIRECT = "/admin/materials";

export const safeRedirect = (
  value: string | null,
  fallback: string = DEFAULT_AUTH_REDIRECT,
) => {
  if (!value) return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  return value;
};
