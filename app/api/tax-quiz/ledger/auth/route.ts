import { NextResponse } from "next/server";
import {
  authenticateTaxQuizUser,
  clearLedgerSessionCookie,
  getLedgerPassword,
  isAdminUsername,
  setLedgerSessionCookie,
  setUserSessionCookie,
  verifyLedgerPassword,
} from "@/lib/tax-quiz/server";

export const dynamic = "force-dynamic";

type Body = {
  password?: unknown;
  username?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "提交内容格式不正确" }, { status: 400 });
  }

  const password = typeof body.password === "string" ? body.password : "";
  const username = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";

  if (!password) {
    return NextResponse.json({ ok: false, message: "请输入管理口令或管理员密码" }, { status: 400 });
  }

  // 方式一：填写了账号 -> 校验数据中台管理员白名单账号
  if (username) {
    if (!isAdminUsername(username)) {
      return NextResponse.json({ ok: false, message: "该账号没有台账管理权限" }, { status: 403 });
    }
    try {
      const user = await authenticateTaxQuizUser(username, password);
      if (!user) {
        return NextResponse.json({ ok: false, message: "管理员账号或密码不正确" }, { status: 401 });
      }
      const response = NextResponse.json({ ok: true });
      setUserSessionCookie(response, user);
      setLedgerSessionCookie(response);
      return response;
    } catch (cause) {
      console.error("[tax-quiz] 台账管理员登录失败", cause);
      return NextResponse.json({ ok: false, message: "登录服务异常，请稍后再试" }, { status: 500 });
    }
  }

  // 方式二：仅输入管理口令
  if (!getLedgerPassword()) {
    return NextResponse.json(
      { ok: false, message: "服务端未配置 TAX_QUIZ_LEDGER_PASSWORD，请先在环境变量中配置台账口令" },
      { status: 503 },
    );
  }

  if (!verifyLedgerPassword(password)) {
    return NextResponse.json({ ok: false, message: "台账管理口令不正确" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  setLedgerSessionCookie(response);
  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  clearLedgerSessionCookie(response);
  return response;
}
