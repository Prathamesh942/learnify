// middleware.ts (NextAuth v5)
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const session = req.auth;
  const path = req.nextUrl.pathname;

  // 🔒 Redirect if not logged in
  if (!session) {
    return Response.redirect(new URL("/sign-in", req.url));
  }

  // 🎓 Role-based redirects
  const role = session.user?.role;

  if (path.startsWith("/instructor") && role !== "instructor") {
    return Response.redirect(new URL("/student/courses", req.url));
  }

  if (path.startsWith("/student") && role !== "student") {
    return Response.redirect(new URL("/instructor", req.url));
  }

  // ✅ Continue normally
  return NextResponse.next();
});

export const config = {
  matcher: ["/instructor/:path*", "/student/:path*"],
};
