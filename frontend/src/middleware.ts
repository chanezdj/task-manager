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

  const userPermissionsArray = Object.values(sessionData.permissions);

  //Vérifier l'accès à certaines pages
  if (pathname.startsWith("/users/update/")) {
    if (
      !userPermissionsArray.includes("edit-user") &&
      !userPermissionsArray.includes("edit-my-users")
    ) {
      return NextResponse.redirect(new URL("/users", request.url));
    }
  }
  // 3lsh dert hna malgre kayn 403 page ? cuz 403 hetta tl79 la fonction t3 backend bch tredergi + mdlwr verfier les permission edit et edit my et permmet qui a edit -my sans la verficiation de service id

  if (pathname.startsWith("/roles/update/")) {
    if (!userPermissionsArray.includes("edit-role")) {
      return NextResponse.redirect(new URL("/roles", request.url));
    }
  }
  if (pathname.startsWith("/tasks/update/")) {
    if (!userPermissionsArray.includes("edit-task")) {
      return NextResponse.redirect(new URL("/errors/403", request.url));
    }
  }
  if (pathname.startsWith("/activities/update/")) {
    if (
      !userPermissionsArray.includes("edit-activity") &&
      !userPermissionsArray.includes("edit-my-activity")
    ) {
      return NextResponse.redirect(new URL("/errors/403", request.url));
    }
  }
  if (pathname.startsWith("/activities/create/")) {
    if (
      !userPermissionsArray.includes("create-activity") &&
      !userPermissionsArray.includes("create-my-activity")
    ) {
      return NextResponse.redirect(new URL("/errors/403", request.url));
    }
  }
  if (pathname.includes("/Activitytasks/update/")) {
    if (
      !userPermissionsArray.includes("edit-my-task") &&
      !userPermissionsArray.includes("edit-task")
    ) {
      return NextResponse.redirect(new URL("/errors/403", request.url));
    }
  }
  if (pathname.includes("/Activitytasks/create")) {
    if (
      !userPermissionsArray.includes("create-my-task") &&
      !userPermissionsArray.includes("create-task")
    ) {
      return NextResponse.redirect(new URL("/errors/403", request.url));
    }
  }
  //Bloquer /login et /register pour les utilisateurs connectés
  if (pathname === "/login" || pathname === "/register") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
