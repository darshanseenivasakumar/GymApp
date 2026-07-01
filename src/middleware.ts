import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

// Routes that require authentication
const PROTECTED_ROUTES = [
  "/dashboard",
  "/workouts",
  "/nutrition",
  "/body",
  "/progress",
  "/habits",
  "/calendar",
  "/social",
  "/messages",
  "/exercises",
  "/ai",
  "/settings",
  "/notifications",
  "/trainer",
  "/gym",
  "/admin",
];

// Routes that require specific roles
const ROLE_ROUTES: Record<string, string[]> = {
  "/trainer": ["TRAINER", "ADMIN", "SUPER_ADMIN"],
  "/gym": ["GYM_MANAGER", "ADMIN", "SUPER_ADMIN"],
  "/admin": ["ADMIN", "SUPER_ADMIN"],
};

// Routes accessible only when NOT authenticated
const AUTH_ROUTES = [
  "/auth/login",
  "/auth/signup",
  "/auth/forgot-password",
  "/auth/reset-password",
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Security headers
  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(self), microphone=(), geolocation=(self)"
  );
  response.headers.set(
    "Content-Security-Policy",
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: blob: https://res.cloudinary.com https://lh3.googleusercontent.com",
      "connect-src 'self' https://api.stripe.com https://vitals.vercel-insights.com",
      "frame-src https://js.stripe.com https://hooks.stripe.com",
    ].join("; ")
  );

  // Get session
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isProtected = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  // Redirect authenticated users away from auth pages
  if (isAuthRoute && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Redirect unauthenticated users to login
  if (isProtected && !session) {
    const loginUrl = new URL("/auth/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Role-based access control
  if (session) {
    for (const [route, allowedRoles] of Object.entries(ROLE_ROUTES)) {
      if (pathname.startsWith(route)) {
        const userRole = session.user.role as string;
        if (!allowedRoles.includes(userRole)) {
          return NextResponse.redirect(new URL("/dashboard", request.url));
        }
      }
    }

    // Inject user context into headers for API routes
    response.headers.set("x-user-id", session.user.id);
    response.headers.set("x-user-role", session.user.role as string);
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api/auth|_next/static|_next/image|favicon.ico|public|icons|images|sw.js).*)",
  ],
};
