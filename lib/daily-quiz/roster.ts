import { createHash } from "node:crypto";
import type { DailyAssignee } from "./types";

export type { DailyAssignee };

/** 文件名前缀。同一天同一姓名和手机号只能交一次，同一手机号的不同姓名互不影响。 */
export function personStamp(name: string, phone: string): string {
  const digest = createHash("sha256").update(`${phone}\n${name.trim()}`).digest("hex").slice(0, 12);
  return `${phone}_${digest}`;
}

export function findAccount(assignees: DailyAssignee[] | undefined, username: string): DailyAssignee | null {
  const wanted = username.trim();
  const hits = (assignees ?? []).filter((item) => item.username.trim() === wanted);
  return hits.length === 1 ? hits[0] : null;
}

export function findAssignee(assignees: DailyAssignee[] | undefined, name: string, phone: string): DailyAssignee | null {
  const wanted = name.trim();
  const hits = (assignees ?? []).filter((item) => item.name.trim() === wanted && item.phone === phone);
  return hits.length === 1 ? hits[0] : null;
}
