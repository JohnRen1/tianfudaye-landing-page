import { NextResponse } from "next/server";
import { clearUserSessionCookie, readUserSession } from "@/lib/tax-quiz/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const user = readUserSession(request);
    return NextResponse.json({ ok: true, user });
  } catch {
    return NextResponse.json({ ok: true, user: null });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  clearUserSessionCookie(response);
  return response;
}
