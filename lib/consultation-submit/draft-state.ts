export const MAX_DRAFT_FILES = 3;
export const MAX_DRAFT_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const DRAFT_KEY_PREFIX = "consultation_submit_draft_v1:";

export type PublicConsultationDraft = {
  servedAt: string;
  customer: string;
  contact: string;
  serviceItem: string;
  category: string;
  question: string;
  answer: string;
  transferred: "是" | "否";
  transferredTo: string;
};

export interface DraftStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function shanghaiTodayIso(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function freshConsultationDraft(today = shanghaiTodayIso()): PublicConsultationDraft {
  return {
    servedAt: today,
    customer: "",
    contact: "",
    serviceItem: "",
    category: "",
    question: "",
    answer: "",
    transferred: "否",
    transferredTo: "",
  };
}

export function continueSameCustomerDraft(previous: PublicConsultationDraft): PublicConsultationDraft {
  return {
    servedAt: previous.servedAt || shanghaiTodayIso(),
    customer: previous.customer,
    contact: previous.contact,
    serviceItem: previous.serviceItem,
    category: "",
    question: "",
    answer: "",
    transferred: "否",
    transferredTo: "",
  };
}

export function hasUnsentContent(draft: PublicConsultationDraft): boolean {
  return Boolean(
    draft.customer.trim() ||
      draft.contact.trim() ||
      draft.question.trim() ||
      draft.answer.trim() ||
      draft.category.trim() ||
      draft.serviceItem.trim(),
  );
}

export function saveStoredDraft(
  storage: DraftStorageLike | null | undefined,
  userId: string,
  draft: PublicConsultationDraft,
): void {
  if (!storage || !userId) return;
  try {
    storage.setItem(`${DRAFT_KEY_PREFIX}${userId}`, JSON.stringify(draft));
  } catch {
    // Storage quota or private-mode restrictions never block form typing.
  }
}

export function loadStoredDraft(
  storage: DraftStorageLike | null | undefined,
  userId: string,
  today = shanghaiTodayIso(),
): PublicConsultationDraft {
  const fallback = freshConsultationDraft(today);
  if (!storage || !userId) return fallback;
  try {
    const raw = storage.getItem(`${DRAFT_KEY_PREFIX}${userId}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PublicConsultationDraft>;
    return {
      servedAt: typeof parsed.servedAt === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.servedAt) ? parsed.servedAt : today,
      customer: typeof parsed.customer === "string" ? parsed.customer : "",
      contact: typeof parsed.contact === "string" ? parsed.contact : "",
      serviceItem: typeof parsed.serviceItem === "string" ? parsed.serviceItem : "",
      category: typeof parsed.category === "string" ? parsed.category : "",
      question: typeof parsed.question === "string" ? parsed.question : "",
      answer: typeof parsed.answer === "string" ? parsed.answer : "",
      transferred: parsed.transferred === "是" ? "是" : "否",
      transferredTo: parsed.transferred === "是" && typeof parsed.transferredTo === "string" ? parsed.transferredTo : "",
    };
  } catch {
    return fallback;
  }
}

export function clearStoredDraft(storage: DraftStorageLike | null | undefined, userId: string): void {
  if (!storage || !userId) return;
  try {
    storage.removeItem(`${DRAFT_KEY_PREFIX}${userId}`);
  } catch {
    // Ignore
  }
}

export function appendValidatedFiles(
  current: File[],
  incoming: File[],
): { files: File[]; error: string } {
  const next = [...current];
  for (const file of incoming) {
    if (file.size <= 0) {
      return { files: next, error: `文件「${file.name}」内容为空，请重新选择` };
    }
    if (file.size > MAX_DRAFT_FILE_BYTES) {
      return { files: next, error: `附件「${file.name}」超过 5 MB 上限，请压缩或裁剪后再传` };
    }
    if (next.length >= MAX_DRAFT_FILES) {
      return { files: next, error: `单条咨询记录最多附带 ${MAX_DRAFT_FILES} 个文件，可分条提交或先移除旧文件` };
    }
    next.push(file);
  }
  return { files: next, error: "" };
}

export interface ClipboardItemLike {
  kind: string;
  type: string;
  getAsFile(): File | null;
}

export function extractClipboardImageFiles(
  items: ArrayLike<ClipboardItemLike> | null | undefined,
  existingCount = 0,
): File[] {
  if (!items) return [];
  const extracted: File[] = [];
  for (let i = 0; i < items.length; i += 1) {
    const item = items[i];
    if (!item || item.kind !== "file" || !item.type.startsWith("image/")) continue;
    const raw = item.getAsFile();
    if (!raw) continue;
    const ext = item.type.split("/")[1]?.replace(/[^a-z0-9]/gi, "") || "png";
    const index = existingCount + extracted.length + 1;
    const named =
      raw.name && raw.name !== "image.png" && raw.name !== "blob"
        ? raw
        : new File([raw], `粘贴截图-${index}.${ext}`, { type: raw.type || item.type });
    extracted.push(named);
  }
  return extracted;
}

export function filterSuggestions(options: string[], query: string, limit = 12): string[] {
  const q = query.trim().toLowerCase();
  const filtered = q ? options.filter((item) => item.toLowerCase().includes(q)) : options;
  return filtered.slice(0, limit);
}

export function formatFileBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
