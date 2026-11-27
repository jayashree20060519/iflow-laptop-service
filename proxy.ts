
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          supabaseResponse = NextResponse.next({
            request,
          });

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Allow both registered admin email addresses.
  const adminEmails = [
    process.env.ADMIN_EMAIL,
    "iflowsystems2@gmail.com",
  ]
    .filter(Boolean)
    .map((email) => email!.trim().toLowerCase());

  const isAdmin =
    Boolean(user?.email) &&
    adminEmails.includes(user!.email!.trim().toLowerCase());

  const isLoginPage = request.nextUrl.pathname === "/admin/login";

  if (!isAdmin && !isLoginPage) {
    return NextResponse.redirect(
      new URL("/admin/login", request.url)
    );
  }

  if (isAdmin && isLoginPage) {
    return NextResponse.redirect(
      new URL("/admin", request.url)
    );
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/admin/:path*"],
};
