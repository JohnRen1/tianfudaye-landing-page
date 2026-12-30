import type { Metadata } from "next";
import { cookies } from "next/headers";
import {
  ConsultationSubmitApp,
  type InitialConsultationSession,
} from "@/components/consultation-submit/consultation-submit-app";
import { defaultConsultationApi, SESSION_COOKIE_NAME } from "@/lib/consultation-submit/service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "咨询记录登记",
  description: "出差及外勤人员公网咨询问答登记入口",
};

export default async function ConsultationSubmitPage() {
  let initialSession: InitialConsultationSession = { ok: true, authenticated: false };
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (token) {
      const res = await defaultConsultationApi.getSession(
        new Request("http://localhost/api/consultation-submit/session", {
          headers: { cookie: `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}` },
        }),
      );
      const body = (await res.json()) as InitialConsultationSession;
      if (body && body.ok) {
        initialSession = body;
      }
    }
  } catch (cause) {
    console.error("[consultation-submit] 首屏会话检查失败", cause);
  }

  return <ConsultationSubmitApp initialSession={initialSession} />;
}
