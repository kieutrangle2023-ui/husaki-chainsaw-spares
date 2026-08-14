import { NextResponse, type NextRequest } from "next/server";

const CART_COOKIE = "cart_token";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  if (!request.cookies.get(CART_COOKIE)) {
    response.cookies.set(CART_COOKIE, crypto.randomUUID(), {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }
  return response;
}

export const config = {
  matcher: "/((?!_next/static|_next/image|favicon.ico).*)",
};
