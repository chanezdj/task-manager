
import {  NextRequest, NextResponse } from "next/server";
import { checkSession } from "@/actions/auth";

export async function middleware(request: NextRequest)  {
  
  const { pathname } = request.nextUrl;

  const isAuthenticated = await checkSession();
  console.log("isAuthenticated:", isAuthenticated);

  if (isAuthenticated) {
    if (pathname === "/login" || pathname==="/register") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  } else {
    if (pathname === "/login"|| pathname==="/register") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
