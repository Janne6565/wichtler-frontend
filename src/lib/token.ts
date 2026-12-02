/** Claims the backend puts into an access token. See JwtService on the backend. */
export interface TokenClaims {
  readonly sub: string;
  readonly kind: "ADMIN" | "MEMBER";
  readonly name: string;
  readonly sessionId?: string;
  readonly mustChangePassword?: boolean;
  readonly exp: number;
}

/** Reads the payload without verifying it; the server verifies on every request. */
export function decodeToken(token: string): TokenClaims | null {
  const part = token.split(".")[1];
  if (!part) return null;
  try {
    const json = atob(part.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(json, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)) as TokenClaims;
  } catch {
    return null;
  }
}
