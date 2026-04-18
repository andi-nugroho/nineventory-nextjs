import { auth } from "@/auth";

export const proxy = auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  const isApiAuthRoute = nextUrl.pathname.startsWith("/api/auth");
  const isAuthRoute = ["/login", "/register"].includes(nextUrl.pathname);
  const isPublicAsset = nextUrl.pathname.startsWith("/assets") || 
                        nextUrl.pathname.startsWith("/favicon") ||
                        nextUrl.pathname.startsWith("/logo") ||
                        nextUrl.pathname.endsWith(".svg") ||
                        nextUrl.pathname.endsWith(".png") ||
                        nextUrl.pathname.endsWith(".jpg") ||
                        nextUrl.pathname.endsWith(".webm");

  const isProtectedRoute = !isAuthRoute && 
                          nextUrl.pathname !== "/" && 
                          !nextUrl.pathname.startsWith("/api") &&
                          !isPublicAsset;

  if (isApiAuthRoute || isPublicAsset) return;

  if (isAuthRoute) {
    if (isLoggedIn) {
      return Response.redirect(new URL("/dashboard", nextUrl));
    }
    return;
  }

  if (isProtectedRoute && !isLoggedIn) {
    return Response.redirect(new URL("/login", nextUrl));
  }

  return;
});

export default proxy;

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|assets|uploads|favicon.ico|logo.svg).*)"],
};
