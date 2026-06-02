import { NextRequest } from "next/server";

import { decrypt } from "./lib/utils";

import { updateCookie, getCookie } from "@/actions/cookies";

export async function middleware(request: NextRequest) {
  await updateCookie(request);
  if (request.nextUrl.pathname.endsWith("/edit-user")) {
    console.log(getCookie()?.value);
    const userId = request.nextUrl.searchParams.get("id");
    console.log(userId);
    // if (userId !== request.user.id) {
    //   return new Response("Unauthorized", { status: 401 });
    // }
  }
}
