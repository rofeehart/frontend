// import { NextResponse } from "next/server";
// import { cookies } from "next/headers";

// export async function POST(request) {
//   const cookieStore = cookies();
//   cookieStore.delete("author-auth");

//   return NextResponse.redirect(new URL("/", request.url));
// }

import { NextResponse } from "next/server";

export async function POST(request) {
  const response = NextResponse.redirect(new URL("/", request.url));

  response.cookies.set("author-auth", "", {
    httpOnly: true,
    expires: new Date(0),
    path: "/",
  });

  return response;
}