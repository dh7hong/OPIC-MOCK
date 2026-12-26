import "server-only";

import { createCipheriv, createDecipheriv, createHash, randomBytes, randomInt } from "node:crypto";

/**
 * The copy of a student's password that the administrator can read.
 *
 * Sign-in never uses it: that stays on the one-way hash in passwordHash. This
 * copy is encrypted (AES-256-GCM) with PASSWORD_VIEW_KEY, which lives in the
 * environment and never in the database, so a leaked database alone does not
 * give the passwords away. Without the key nothing is stored or shown.
 */

function key(): Buffer | null {
  const secret = process.env.PASSWORD_VIEW_KEY?.trim();
  if (!secret || secret.length < 32) return null;
  return createHash("sha256").update(secret).digest();
}

export function vaultReady(): boolean {
  return key() !== null;
}

/** Encrypts a password for one account. The email is bound in, so a value cannot be moved to another row. */
export function sealPassword(password: string, email: string): string | null {
  const k = key();
  if (!k) return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", k, iv);
  cipher.setAAD(Buffer.from(email));
  const body = Buffer.concat([cipher.update(password, "utf8"), cipher.final()]);
  return ["v1", iv, cipher.getAuthTag(), body].map((p) => (typeof p === "string" ? p : p.toString("base64url"))).join(".");
}

/** Null when there is no key, the key has changed, or the value was altered. */
export function openPassword(sealed: string, email: string): string | null {
  const k = key();
  const [version, iv, tag, body] = sealed.split(".");
  if (!k || version !== "v1" || !iv || !tag || body === undefined) return null;
  try {
    const decipher = createDecipheriv("aes-256-gcm", k, Buffer.from(iv, "base64url"), { authTagLength: 16 });
    decipher.setAAD(Buffer.from(email));
    decipher.setAuthTag(Buffer.from(tag, "base64url"));
    return Buffer.concat([decipher.update(Buffer.from(body, "base64url")), decipher.final()]).toString("utf8");
  } catch {
    return null;
  }
}

/** A readable random password, without look-alike characters. */
export function generatePassword(length = 12): string {
  const alphabet = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
  return Array.from({ length }, () => alphabet[randomInt(alphabet.length)]).join("");
}
