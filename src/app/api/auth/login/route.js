import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  try {
    const res = await axios.post("http://localhost:9000/author/login", body);
    const data = res.data;
    console.log(res.data);
    const response = NextResponse.json({ message: data.message });
    response.cookies.set("author-auth", data.token, {
      sameSite: "strict",
      httpOnly: true,
      secure: true,
      maxAge: "36000",
    });
    return response;
  } catch (error) {
    if (error.response) {
      return NextResponse.json(error.response.data, { status: 400 });
    } else if (error.request) {
      return NextResponse.json({ message: "No response received from server" }, { status: 400 });
    } else {
      return NextResponse.json(error.message, { status: 400 });
    }
  }
}

// response.cookies.set("author-auth", token, {
//   httpOnly: true,
//   secure: process.env.NODE_ENV === "production",
//   sameSite: process.env.NODE_ENV === "production" ? "lax" : "none",
//   path: "/",
// });

// response.cookies.set("author-auth", data.token, {
//       sameSite: "none", // allows cross-origin (mobile IPs, dev tools)
//       httpOnly: true,
//       secure: false, // allow on http for local dev
//       path: "/", // ensure cookie is sent everywhere
//       maxAge: 36000,
//     });
