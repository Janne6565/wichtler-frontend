/** Distinct roots per resource, so invalidating one never hits another by prefix. */
export const queryKeys = {
  invite: (code: string) => ["invite", code] as const,
  memberView: (sessionId: string) => ["memberView", sessionId] as const,
  adminSessionList: () => ["adminSessionList"] as const,
  adminSession: (sessionId: string) => ["adminSession", sessionId] as const,
  adminAssignments: (sessionId: string) => ["adminAssignments", sessionId] as const,
};
