import { NextResponse } from "next/server";
import { getLedgerPassword, hasLedgerAccess, listTaxQuizAttempts } from "@/lib/tax-quiz/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!hasLedgerAccess(request)) {
    return NextResponse.json(
      {
        ok: false,
        unauthorized: true,
        passwordConfigured: Boolean(getLedgerPassword()),
        message: "请先验证台账管理权限",
      },
      { status: 401 },
    );
  }

  try {
    const attempts = await listTaxQuizAttempts(500);
    return NextResponse.json({ ok: true, attempts });
  } catch (cause) {
    console.error("[tax-quiz] 查询台账失败", cause);
    return NextResponse.json({ ok: false, message: "读取台账失败，请检查数据库表是否已创建" }, { status: 500 });
  }
}
