import { defaultConsultationApi } from "@/lib/consultation-submit/service";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  return defaultConsultationApi.login(request);
}
