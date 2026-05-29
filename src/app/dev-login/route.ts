import { NextRequest, NextResponse } from "next/server";

const DEV_TOKEN = "triskell-dev-2026";

export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token");
  const action = request.nextUrl.searchParams.get("action");

  // Exit dev mode
  if (action === "exit") {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("_dev_bypass");
    return response;
  }

  // Validate token
  if (token !== DEV_TOKEN) {
    return new NextResponse("Accesso non autorizzato", { status: 401 });
  }

  // Set dev bypass cookie and redirect to dashboard
  const response = NextResponse.redirect(new URL("/dashboard", request.url));
  response.cookies.set("_dev_bypass", DEV_TOKEN, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 8, // 8 ore
    path: "/",
  });
  return response;
}
