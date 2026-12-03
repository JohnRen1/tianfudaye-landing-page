import { scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { findAccount, type DailyAssignee } from "./roster";

const scryptAsync = promisify(scrypt);

/** 与数据中台 security.hash_password 同一套：scrypt$盐$摘要，N=16384。 */
export async function verifyPlatformPassword(password: string, encoded: string): Promise<boolean> {
  if (password.length < 4 || password.length > 256) return false;
  const [scheme, salt, expected] = encoded.split("$");
  if (scheme !== "scrypt" || !salt || !expected) return false;
  const actual = (await scryptAsync(password, salt, 64, { N: 16384, r: 8, p: 1 })) as Buffer;
  const expectedBytes = Buffer.from(expected, "hex");
  if (actual.length !== expectedBytes.length) return false;
  return timingSafeEqual(actual, expectedBytes);
}

export async function authenticateAccount(
  assignees: DailyAssignee[] | undefined,
  username: string,
  password: string,
): Promise<DailyAssignee | null> {
  const account = findAccount(assignees, username);
  if (!account?.passwordHash) return null;
  const matched = await verifyPlatformPassword(password, account.passwordHash);
  return matched ? account : null;
}
