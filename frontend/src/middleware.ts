import { NextRequest, NextResponse } from "next/server";
import { checkSession } from "@/actions/auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionData = await checkSession(); // Vérifie si l'utilisateur est connecté

  if (!sessionData) {
    // Rediriger vers /login si non authentifié
    if (pathname === "/login" || pathname === "/register") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const userPermissions = sessionData.permissions || [];
  const userPermissionsArray = Object.values(sessionData.permissions);

  // Vérifier l'accès à certaines pages
  if (pathname.startsWith("/users/update/")) {
    if (
      !userPermissionsArray.includes("edit-user") &&
      !userPermissionsArray.includes("edit-my-users")
    ) {
      return NextResponse.redirect(new URL("/users", request.url));
    }
  }

  if (pathname.startsWith("/roles/update/")) {
    if (!userPermissionsArray.includes("edit-role")) {
      return NextResponse.redirect(new URL("/roles", request.url));
    }
  }

  // Bloquer /login et /register pour les utilisateurs connectés
  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
