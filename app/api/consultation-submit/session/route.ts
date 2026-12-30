import { defaultConsultationApi } from "@/lib/consultation-submit/service";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  return defaultConsultationApi.getSession(request);
}
