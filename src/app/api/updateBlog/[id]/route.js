import axios from "axios";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
  const blogId = params.id;
  const body = await request.json();

  if(!body){
    return NextResponse.json({message: "Body is required"}, {status: 400})
  }
  
  try {
    const response = await axios.put(`http://localhost:9000/blog/${blogId}`, body);
    return NextResponse.json({ data: response.data }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
