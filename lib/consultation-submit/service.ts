import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { verifyPlatformPassword } from "@/lib/daily-quiz/password";
import { createServiceClient } from "@/lib/supabase";
import type {
  ConsultationAssignee,
  ConsultationReceipt,
  ConsultationRoster,
  PendingConsultationAttachment,
  PendingConsultationSubmission,
  PublicConsultationOptions,
  PublicConsultationUser,
} from "./types";

export const CONSULTATION_BUCKET = "consultation-sync";
export const SESSION_COOKIE_NAME = "consultation_submit_session";
export const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days
export const MAX_ATTACHMENTS = 3;
export const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const SAFE_SUBMISSION_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export interface ConsultationSyncStore {
  readRoster(): Promise<ConsultationRoster | null>;
  writeAttachment(objectPath: string, bytes: Uint8Array, contentType: string): Promise<void>;
  writePending(submission: PendingConsultationSubmission): Promise<void>;
  readPending(submissionId: string): Promise<PendingConsultationSubmission | null>;
  writeReceipt(receipt: ConsultationReceipt): Promise<void>;
  listReceipts(userId: string, limit?: number): Promise<ConsultationReceipt[]>;
}

export class MemoryConsultationSyncStore implements ConsultationSyncStore {
  private roster: ConsultationRoster | null = null;
  private attachments = new Map<string, { bytes: Uint8Array; contentType: string }>();
  private pending = new Map<string, PendingConsultationSubmission>();
  private receipts = new Map<string, Map<string, ConsultationReceipt>>();

  putRoster(roster: ConsultationRoster): void {
    this.roster = structuredClone(roster);
  }

  async readRoster(): Promise<ConsultationRoster | null> {
    return this.roster ? structuredClone(this.roster) : null;
  }

  async writeAttachment(objectPath: string, bytes: Uint8Array, contentType: string): Promise<void> {
    this.attachments.set(objectPath, { bytes: new Uint8Array(bytes), contentType });
  }

  async writePending(submission: PendingConsultationSubmission): Promise<void> {
    this.pending.set(submission.submissionId, structuredClone(submission));
  }

  async readPending(submissionId: string): Promise<PendingConsultationSubmission | null> {
    const hit = this.pending.get(submissionId);
    return hit ? structuredClone(hit) : null;
  }

  async writeReceipt(receipt: ConsultationReceipt): Promise<void> {
    let bucket = this.receipts.get(receipt.userId);
    if (!bucket) {
      bucket = new Map();
      this.receipts.set(receipt.userId, bucket);
    }
    bucket.set(receipt.submissionId, structuredClone(receipt));
  }

  async listReceipts(userId: string, limit = 15): Promise<ConsultationReceipt[]> {
    const bucket = this.receipts.get(userId);
    if (!bucket) return [];
    return Array.from(bucket.values())
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
      .slice(0, limit)
      .map((item) => structuredClone(item));
  }
}

export class FileConsultationSyncStore implements ConsultationSyncStore {
  private root: string;

  constructor(rootDir: string) {
    this.root = path.resolve(rootDir);
  }

  private resolveTarget(relPath: string): string {
    const target = path.resolve(this.root, relPath.replace(/^\/+/, ""));
    if (target !== this.root && !target.startsWith(`${this.root}${path.sep}`)) {
      throw new Error("非法本地中转路径");
    }
    return target;
  }

  async readRoster(): Promise<ConsultationRoster | null> {
    try {
      const raw = await readFile(this.resolveTarget("config/roster.json"), "utf-8");
      return JSON.parse(raw) as ConsultationRoster;
    } catch {
      return null;
    }
  }

  async writeAttachment(objectPath: string, bytes: Uint8Array, _contentType: string): Promise<void> {
    const target = this.resolveTarget(objectPath);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, bytes);
  }

  async writePending(submission: PendingConsultationSubmission): Promise<void> {
    const target = this.resolveTarget(`pending/${submission.submissionId}.json`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, JSON.stringify(submission, null, 2), "utf-8");
  }

  async readPending(submissionId: string): Promise<PendingConsultationSubmission | null> {
    try {
      const raw = await readFile(this.resolveTarget(`pending/${submissionId}.json`), "utf-8");
      return JSON.parse(raw) as PendingConsultationSubmission;
    } catch {
      return null;
    }
  }

  async writeReceipt(receipt: ConsultationReceipt): Promise<void> {
    const target = this.resolveTarget(`receipts/${receipt.userId}/${receipt.submissionId}.json`);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, JSON.stringify(receipt, null, 2), "utf-8");
  }

  async listReceipts(userId: string, limit = 15): Promise<ConsultationReceipt[]> {
    try {
      const dir = this.resolveTarget(`receipts/${userId}`);
      const names = (await readdir(dir)).filter((n) => n.endsWith(".json"));
      const items = await Promise.all(
        names.map(async (fileName) => {
          try {
            const raw = await readFile(path.join(dir, fileName), "utf-8");
            return JSON.parse(raw) as ConsultationReceipt;
          } catch {
            return null;
          }
        }),
      );
      return items
        .filter((item): item is ConsultationReceipt => Boolean(item))
        .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
        .slice(0, limit);
    } catch {
      return [];
    }
  }
}

export class SupabaseConsultationSyncStore implements ConsultationSyncStore {
  async readRoster(): Promise<ConsultationRoster | null> {
    const supabase = createServiceClient();
    const { data, error } = await supabase.storage.from(CONSULTATION_BUCKET).download("config/roster.json");
    if (error || !data) return null;
    return JSON.parse(await data.text()) as ConsultationRoster;
  }

  async writeAttachment(objectPath: string, bytes: Uint8Array, contentType: string): Promise<void> {
    const supabase = createServiceClient();
    const { error } = await supabase.storage
      .from(CONSULTATION_BUCKET)
      .upload(objectPath, new Blob([bytes], { type: contentType }), { contentType, upsert: true });
    if (error) throw new Error(`上传附件失败：${error.message}`);
  }

  async writePending(submission: PendingConsultationSubmission): Promise<void> {
    const supabase = createServiceClient();
    const body = JSON.stringify(submission, null, 2);
    const { error } = await supabase.storage
      .from(CONSULTATION_BUCKET)
      .upload(`pending/${submission.submissionId}.json`, new Blob([body], { type: "application/json" }), {
        contentType: "application/json; charset=utf-8",
        upsert: true,
      });
    if (error) throw new Error(`保存咨询记录失败：${error.message}`);
  }

  async readPending(submissionId: string): Promise<PendingConsultationSubmission | null> {
    const supabase = createServiceClient();
    const { data, error } = await supabase.storage
      .from(CONSULTATION_BUCKET)
      .download(`pending/${submissionId}.json`);
    if (error || !data) return null;
    return JSON.parse(await data.text()) as PendingConsultationSubmission;
  }

  async writeReceipt(receipt: ConsultationReceipt): Promise<void> {
    const supabase = createServiceClient();
    const body = JSON.stringify(receipt, null, 2);
    const { error } = await supabase.storage
      .from(CONSULTATION_BUCKET)
      .upload(`receipts/${receipt.userId}/${receipt.submissionId}.json`, new Blob([body], { type: "application/json" }), {
        contentType: "application/json; charset=utf-8",
        upsert: true,
      });
    if (error) throw new Error(`保存提交回执失败：${error.message}`);
  }

  async listReceipts(userId: string, limit = 15): Promise<ConsultationReceipt[]> {
    const supabase = createServiceClient();
    const { data: files, error } = await supabase.storage
      .from(CONSULTATION_BUCKET)
      .list(`receipts/${userId}`, {
        limit: 40,
        sortBy: { column: "updated_at", order: "desc" },
      });
    if (error || !files?.length) return [];
    const jsonNames = files
      .map((item) => item.name)
      .filter((name) => name.endsWith(".json"))
      .slice(0, limit);
    const loaded = await Promise.all(
      jsonNames.map(async (fileName) => {
        const { data } = await supabase.storage
          .from(CONSULTATION_BUCKET)
          .download(`receipts/${userId}/${fileName}`);
        if (!data) return null;
        try {
          return JSON.parse(await data.text()) as ConsultationReceipt;
        } catch {
          return null;
        }
      }),
    );
    return loaded
      .filter((item): item is ConsultationReceipt => Boolean(item))
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))
      .slice(0, limit);
  }
}

export function findConsultationAccount(
  assignees: ConsultationAssignee[] | undefined,
  identifier: string,
): ConsultationAssignee | null {
  const wanted = identifier.trim();
  if (!wanted || !assignees?.length) return null;
  const byUsername = assignees.filter((item) => item.username.trim() === wanted);
  if (byUsername.length === 1) return byUsername[0]!;
  const byName = assignees.filter((item) => item.name.trim() === wanted);
  if (byName.length === 1) return byName[0]!;
  const byPhone = assignees.filter((item) => item.phone && item.phone.trim() === wanted);
  if (byPhone.length === 1) return byPhone[0]!;
  return null;
}

function deriveSigningKey(rawSecret: string): Buffer {
  return createHmac("sha256", rawSecret).update("consultation-submit-session-v1").digest();
}

export function createSessionToken(userId: string, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): string {
  const payload = Buffer.from(
    JSON.stringify({ userId, exp: nowSeconds + SESSION_MAX_AGE_SECONDS }),
    "utf-8",
  ).toString("base64url");
  const sig = createHmac("sha256", deriveSigningKey(secret)).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined,
  secret: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): { userId: string } | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expectedSig = createHmac("sha256", deriveSigningKey(secret)).update(payload).digest();
  const actualSig = Buffer.from(sig, "base64url");
  if (expectedSig.length !== actualSig.length || !timingSafeEqual(expectedSig, actualSig)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as {
      userId?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.userId !== "string" || typeof parsed.exp !== "number" || parsed.exp <= nowSeconds) {
      return null;
    }
    return { userId: parsed.userId };
  } catch {
    return null;
  }
}

function readCookie(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

function buildSessionCookie(token: string, maxAge: number): string {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function toPublicUser(account: ConsultationAssignee): PublicConsultationUser {
  return {
    userId: account.userId,
    name: account.name,
    username: account.username,
  };
}

function toPublicOptions(roster: ConsultationRoster): PublicConsultationOptions {
  return {
    colleagues: roster.colleagues ?? [],
    customerOptions: roster.customerOptions ?? [],
    categories: roster.categories ?? [],
    serviceItems: roster.serviceItems ?? [],
    updatedAt: roster.updatedAt ?? "",
  };
}

function resolveSecret(explicit?: string): string {
  const resolved =
    explicit ||
    process.env.CONSULTATION_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    (process.env.CONSULTATION_SYNC_LOCAL_DIR ? "local-dev-consultation-session-secret" : "");
  if (!resolved) throw new Error("未配置服务端会话签名密钥");
  return resolved;
}

function isRealIsoDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export function createConsultationApiHandlers(deps?: {
  store?: ConsultationSyncStore;
  secret?: string;
}) {
  const getStore = () => {
    if (deps?.store) return deps.store;
    const localDir = process.env.CONSULTATION_SYNC_LOCAL_DIR?.trim();
    if (localDir) return new FileConsultationSyncStore(localDir);
    return new SupabaseConsultationSyncStore();
  };
  const getSecret = () => resolveSecret(deps?.secret);

  async function resolveActiveUser(request: Request, store: ConsultationSyncStore) {
    const token = readCookie(request, SESSION_COOKIE_NAME);
    const verified = verifySessionToken(token, getSecret());
    if (!verified) return null;
    const roster = await store.readRoster();
    if (!roster) return null;
    const account = (roster.assignees ?? []).find((item) => item.userId === verified.userId);
    if (!account) return null;
    return { account, roster };
  }

  async function getSession(request: Request): Promise<Response> {
    try {
      const store = getStore();
      const hit = await resolveActiveUser(request, store);
      if (!hit) {
        return NextResponse.json({ ok: true, authenticated: false });
      }
      const receipts = await store.listReceipts(hit.account.userId, 15);
      return NextResponse.json({
        ok: true,
        authenticated: true,
        user: toPublicUser(hit.account),
        options: toPublicOptions(hit.roster),
        recentReceipts: receipts,
      });
    } catch (cause) {
      console.error("[consultation-submit] 读取会话失败", cause);
      return NextResponse.json({ ok: false, message: "服务暂时不可用，请稍后重试" }, { status: 500 });
    }
  }

  async function login(request: Request): Promise<Response> {
    let body: { username?: unknown; password?: unknown };
    try {
      body = (await request.json()) as { username?: unknown; password?: unknown };
    } catch {
      return NextResponse.json({ ok: false, message: "提交格式不正确" }, { status: 400 });
    }

    const identifier = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!identifier || password.length < 4 || password.length > 256) {
      return NextResponse.json({ ok: false, message: "账号或密码不正确" }, { status: 401 });
    }

    try {
      const store = getStore();
      const roster = await store.readRoster();
      if (!roster) {
        return NextResponse.json({ ok: false, message: "公网登记名单尚未初始化，请联系管理员发布名单" }, { status: 503 });
      }
      const account = findConsultationAccount(roster.assignees, identifier);
      if (!account || !(await verifyPlatformPassword(password, account.passwordHash))) {
        return NextResponse.json({ ok: false, message: "账号或密码不正确，或无咨询登记权限" }, { status: 401 });
      }

      const token = createSessionToken(account.userId, getSecret());
      const receipts = await store.listReceipts(account.userId, 15);
      const res = NextResponse.json({
        ok: true,
        authenticated: true,
        user: toPublicUser(account),
        options: toPublicOptions(roster),
        recentReceipts: receipts,
      });
      res.headers.set("set-cookie", buildSessionCookie(token, SESSION_MAX_AGE_SECONDS));
      return res;
    } catch (cause) {
      console.error("[consultation-submit] 登录失败", cause);
      return NextResponse.json({ ok: false, message: "登录失败，请稍后重试" }, { status: 500 });
    }
  }

  async function logout(): Promise<Response> {
    const res = NextResponse.json({ ok: true });
    res.headers.set("set-cookie", buildSessionCookie("", 0));
    return res;
  }

  async function submit(request: Request): Promise<Response> {
    try {
      const store = getStore();
      const hit = await resolveActiveUser(request, store);
      if (!hit) {
        const res = NextResponse.json({ ok: false, message: "登录状态已失效，请重新登录" }, { status: 401 });
        res.headers.set("set-cookie", buildSessionCookie("", 0));
        return res;
      }

      let form: FormData;
      try {
        form = await request.formData();
      } catch {
        return NextResponse.json({ ok: false, message: "表单数据格式无效" }, { status: 400 });
      }

      const str = (key: string, maxLen: number) => String(form.get(key) ?? "").trim().slice(0, maxLen);
      const rawClientId = str("clientSubmissionId", 64);
      const submissionId = SAFE_SUBMISSION_ID_RE.test(rawClientId) ? rawClientId : `sub_${randomUUID().replace(/-/g, "")}`;
      const servedAt = str("servedAt", 10);
      const customer = str("customer", 200);
      const contact = str("contact", 100);
      const serviceItem = str("serviceItem", 200);
      const category = str("category", 100);
      const question = str("question", 20000);
      const answer = str("answer", 20000);
      const transferred: "是" | "否" = str("transferred", 2) === "是" ? "是" : "否";
      const transferredTo = transferred === "是" ? str("transferredTo", 100) : "";

      if (!isRealIsoDate(servedAt)) {
        return NextResponse.json({ ok: false, message: "请选择有效的服务时间" }, { status: 422 });
      }
      if (!customer) {
        return NextResponse.json({ ok: false, message: "请填写所属企业名称" }, { status: 422 });
      }
      if (!question || !answer) {
        return NextResponse.json({ ok: false, message: "请完整填写咨询问题与回复答案" }, { status: 422 });
      }
      if (transferred === "是" && !transferredTo) {
        return NextResponse.json({ ok: false, message: "开启转咨询时，请填写转询同事姓名" }, { status: 422 });
      }

      const rawFiles = form
        .getAll("files")
        .filter((entry): entry is File => entry instanceof File && entry.size > 0);
      if (rawFiles.length > MAX_ATTACHMENTS) {
        return NextResponse.json({ ok: false, message: `单条记录最多上传 ${MAX_ATTACHMENTS} 个附件` }, { status: 422 });
      }
      for (const file of rawFiles) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          return NextResponse.json({ ok: false, message: `附件「${file.name}」超过 5 MB 限制` }, { status: 422 });
        }
      }

      const attachments: PendingConsultationAttachment[] = [];
      for (let idx = 0; idx < rawFiles.length; idx += 1) {
        const file = rawFiles[idx]!;
        const attId = `att_${idx + 1}_${randomUUID().slice(0, 8)}`;
        const objectPath = `attachments/${submissionId}/${attId}.bin`;
        const contentType = (file.type || "application/octet-stream").slice(0, 120);
        const bytes = new Uint8Array(await file.arrayBuffer());
        await store.writeAttachment(objectPath, bytes, contentType);
        attachments.push({
          id: attId,
          name: (file.name || `附件${idx + 1}`).slice(0, 255),
          size: bytes.byteLength,
          contentType,
          objectPath,
        });
      }

      const submittedAt = new Date().toISOString();
      const pendingPayload: PendingConsultationSubmission = {
        submissionId,
        userId: hit.account.userId,
        name: hit.account.name,
        username: hit.account.username,
        servedAt,
        customer,
        contact,
        serviceItem,
        category,
        question,
        answer,
        transferred,
        transferredTo,
        attachments,
        submittedAt,
      };
      await store.writePending(pendingPayload);

      const receipt: ConsultationReceipt = {
        submissionId,
        userId: hit.account.userId,
        customer,
        servedAt,
        questionSummary: question.replace(/\s+/g, " ").slice(0, 60),
        attachmentCount: attachments.length,
        submittedAt,
        status: "pending",
      };
      await store.writeReceipt(receipt);

      return NextResponse.json({ ok: true, receipt });
    } catch (cause) {
      console.error("[consultation-submit] 提交失败", cause);
      return NextResponse.json({ ok: false, message: "提交失败，请检查网络后重试（本机草稿不会丢失）" }, { status: 500 });
    }
  }

  return { getSession, login, logout, submit };
}

export const defaultConsultationApi = createConsultationApiHandlers();
