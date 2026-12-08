export interface JwtPayload {
  sub?: string;
  email?: string;
  roles?: string[] | string;
  exp?: number;
}

const base64UrlToBase64 = (value: string) => {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padding = base64.length % 4;
  return padding === 0 ? base64 : base64 + "=".repeat(4 - padding);
};

export const decodeJwt = (token: string): JwtPayload | null => {
  try {
    const [, payload] = token.split(".");

    if (!payload) return null;

    const bytes = Uint8Array.from(
      atob(base64UrlToBase64(payload)),
      (char) => char.charCodeAt(0),
    );

    return JSON.parse(new TextDecoder().decode(bytes)) as JwtPayload;
  } catch {
    return null;
  }
};

export const normalizeRoles = (roles: JwtPayload["roles"]): string[] => {
  if (Array.isArray(roles)) return roles;
  if (typeof roles === "string") return roles.split(/[,\s]+/).filter(Boolean);
  return [];
};
