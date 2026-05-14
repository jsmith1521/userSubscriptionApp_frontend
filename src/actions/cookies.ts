"use server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

import { encrypt, decrypt } from "@/lib/utils";

export async function getCookie() {
  const cookie = (await cookies()).get("session");

  return cookie?.value;
}

export async function checkLoginStatus() {
  const cookie = (await cookies()).get("session");
  if (cookie?.value) {
    return true;
  }
  return false;
}

export async function setCookie(user: unknown) {
  const expires = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours
  const session = await encrypt({ user, expires });
  const cookieStore = await cookies();
  cookieStore.set("session", session, { expires, httpOnly: true });
  return {
    success: true,
    message: "cookie created successfully",
  };
}

export async function updateCookie(request: NextRequest) {
  const session = request.cookies.get("session")?.value;
  if (!session) return;

  // Refresh the session so it doesn't expire
  const parsed = await decrypt(session);
  const expires = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours
  parsed.expires = expires;
  const results = NextResponse.next();
  results.cookies.set({
    name: "session",
    value: await encrypt(parsed),
    httpOnly: true,
    expires: expires as Date,
  });
  return results;
}

export async function deleteCookie() {
  const cookieStore = await cookies();
  cookieStore.set("session", "", { expires: new Date(0) });
}
