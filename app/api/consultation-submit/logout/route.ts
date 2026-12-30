import { defaultConsultationApi } from "@/lib/consultation-submit/service";

export const dynamic = "force-dynamic";

export async function POST() {
  return defaultConsultationApi.logout();
}
