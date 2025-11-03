import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export const runtime = "nodejs";

async function authenticate() {
  const cookieStore = await cookies();
  const token = cookieStore.get("author-auth")?.value;
  if (!token) return { token: null, payload: null };

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SECRET)
    );
    return { token, payload };
    // token valid
  } catch (err) {
    if (err.name === "JWTExpired") {
      return NextResponse.json(
        { message: "Token expired, please login again" },
        { status: 401 }
      );
    }
    return NextResponse.json({ message: err.message }, { status: 500 });
  }
}

export async function middleware(request) {
  const { token, payload } = await authenticate();

  if (!token) {
    return NextResponse.redirect(new URL("/auth/signup", request.url));
  }
  if (payload?.role == "admin" && !request.url.includes("/admin")) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!auth|api|_next/static|_next/image|favicon.ico).*)"],
};
