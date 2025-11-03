import axios from "axios";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function POST(request) {
  const body = await request.json();
  if (!body) {
    return NextResponse.json({ message: "Body Required" }, { status: 400 });
  }

  try {
    const cookieStore = cookies();
    const token = cookieStore.get("author-auth")?.value;

    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SECRET)
    );

    const blogData = { ...body, author: payload.id };

    await axios.post("http://localhost:9000/blog", blogData);
    return NextResponse.json(
      { message: "Blog created successfully" },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "An error occurred" },
      { status: 500 }
    );
  }
}
