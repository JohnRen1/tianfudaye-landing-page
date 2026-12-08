import { NextResponse } from "next/server";
import { authenticateTaxQuizUser, setUserSessionCookie } from "@/lib/tax-quiz/server";

export const dynamic = "force-dynamic";

type Body = {
  username?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "提交内容格式不正确" }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!username || password.length < 4 || password.length > 256) {
    return NextResponse.json({ ok: false, message: "账号或密码不正确" }, { status: 401 });
  }

  try {
    const user = await authenticateTaxQuizUser(username, password);
    if (!user) {
      return NextResponse.json({ ok: false, message: "账号或密码不正确，或不在内部名单内" }, { status: 401 });
    }
    const response = NextResponse.json({ ok: true, user });
    setUserSessionCookie(response, user);
    return response;
  } catch (cause) {
    console.error("[tax-quiz] 登录失败", cause);
    return NextResponse.json({ ok: false, message: "登录服务异常，请稍后再试" }, { status: 500 });
  }
}
