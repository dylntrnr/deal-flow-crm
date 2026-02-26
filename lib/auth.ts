import { NextRequest } from "next/server";

export function getAuthToken(request: NextRequest) {
  const header = request.headers.get("authorization");
  if (header?.startsWith("Bearer ")) {
    return header.replace("Bearer ", "").trim();
  }
  return request.cookies.get("token")?.value;
}

export function isAuthorized(request: NextRequest) {
  const expected = process.env.DASHBOARD_TOKEN;
  if (!expected) return false;
  const token = getAuthToken(request);
  return token === expected;
}
