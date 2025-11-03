import axios from "axios";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  try {
    const res = await axios.post("http://localhost:9000/author/signup", body);
    return NextResponse.json({ data: res.data }, { status: 200 });
  } catch (error) {
    if (error.response) {
      return NextResponse.json(error.response.data, { status: 400 });
    } else if (error.request) {
      return NextResponse.json(error.request.data, { status: 400 });
    } else {
      return NextResponse.json(error.message, { status: 400 });
    }
  }
}
