import { NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function POST(request) {
  try{
  const store = await cookies();
  const token = store.get("author-auth")?.value;
  if (!token) {
    return NextResponse.json("Please login to comment", { status: 400 });
  }

  const { payload } = await jwtVerify(
    token,
    new TextEncoder().encode(process.env.JWT_SECRET)
  );
    const body = await request.json();
    const response = await axios.post("http://localhost:9000/comment", {...body, from: payload.id });

    return NextResponse.json({ data: response.data }, { status: 201 });
  } catch (error) {
    console.error("Error creating comment:", error.response?.data || error.message);
    return NextResponse.json(
      { error: error.response?.data?.message || "Failed to create comment" },
      { status: error.response?.status || 500 }
    );
  }
}
