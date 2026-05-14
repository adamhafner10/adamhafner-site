import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "ah_unlocked";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 year

export async function isUnlocked(): Promise<boolean> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === "1";
}

export async function setUnlocked() {
  const store = await cookies();
  store.set({
    name: COOKIE_NAME,
    value: "1",
    httpOnly: false,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: COOKIE_MAX_AGE,
  });
}

/**
 * ManyChat passes ?t=<token> from the IG DM. Token must match env secret.
 * Set MANYCHAT_TOKEN in .env.local and configure same value in ManyChat.
 */
export function isValidManyChatToken(t: string | null | undefined): boolean {
  if (!t) return false;
  const expected = process.env.MANYCHAT_TOKEN;
  if (!expected) return false;
  // constant-time compare
  if (t.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < t.length; i++) {
    diff |= t.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return diff === 0;
}
