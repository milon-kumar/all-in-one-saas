import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Server Action call (form action, ফাইল আপলোড ইত্যাদি) চেনার উপায় —
  // এই ধরনের request-এ এই বিশেষ header থাকে
  const isServerAction = request.headers.get("next-action") !== null;

  // Server Action request-কে middleware নিজে redirect করবে না —
  // action-এর ভেতরের নিজস্ব `if (!user) redirect(...)` চেকটাই কাজ করবে,
  // যেটা সঠিক ফরম্যাটে redirect পাঠায়
  if (
    request.nextUrl.pathname.startsWith("/admin/dashboard") &&
    !user &&
    !isServerAction
  ) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (request.nextUrl.pathname === "/admin/login" && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/dashboard";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
