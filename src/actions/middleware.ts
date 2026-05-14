import { NextRequest } from "next/server";

import { updateCookie } from "@/actions/cookies";

export async function middleware(request: NextRequest) {
  return await updateCookie(request);
}
