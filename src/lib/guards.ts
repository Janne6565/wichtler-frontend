import { redirect } from "@tanstack/react-router";
import { store } from "@/store";

/**
 * Route guards for `beforeLoad`. The first refresh-cookie exchange finishes before the router
 * renders (see main.tsx), so the auth state here is never "unknown".
 */
export function requireAdmin(): void {
  if (store.getState().auth.claims?.kind !== "ADMIN") {
    throw redirect({ to: "/admin/login" });
  }
}

/** Organisers may open any round they take part in; the backend checks the seat. */
export function requireParticipant(sessionId: string): void {
  const claims = store.getState().auth.claims;
  if (claims?.kind === "ADMIN") return;
  if (claims?.kind !== "MEMBER" || claims.sessionId !== sessionId) {
    throw redirect({ to: "/" });
  }
  if (claims.mustChangePassword) {
    throw redirect({ to: "/passwort" });
  }
}

/** Where a signed-in visitor belongs, or null for a stranger. */
export function homeOfCurrentUser():
  | { to: "/admin" }
  | { to: "/runde/$sessionId"; params: { sessionId: string } }
  | null {
  const claims = store.getState().auth.claims;
  if (claims?.kind === "ADMIN") return { to: "/admin" };
  if (claims?.kind === "MEMBER" && claims.sessionId) {
    return { to: "/runde/$sessionId", params: { sessionId: claims.sessionId } };
  }
  return null;
}
