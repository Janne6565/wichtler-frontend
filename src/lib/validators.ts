/** Mirrors the backend's bean validation on JoinAction, ChangePasswordAction and UpdateWishAction. */
export const PASSWORD_MIN = 8;
export const NAME_MAX = 40;
export const WISH_MAX = 400;
export const MIN_MEMBERS_TO_ROLL = 3;

export function isPasswordLongEnough(password: string): boolean {
  return password.length >= PASSWORD_MIN;
}

export function passwordsMatch(password: string, repeat: string): boolean {
  return password.length > 0 && password === repeat;
}

export function isNameTooLong(name: string): boolean {
  return name.trim().length > NAME_MAX;
}

/** Accepts "20", "20,50" and "20.50". Returns null for anything else. */
export function parseBudget(input: string): number | null {
  const normalised = input.trim().replace(",", ".");
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(normalised)) return null;
  return Number(normalised);
}

/** Invite codes are matched case-insensitively; spaces typed around the dash are dropped. */
export function normaliseCode(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s*-\s*/g, "-")
    .replace(/\s+/g, "-");
}
