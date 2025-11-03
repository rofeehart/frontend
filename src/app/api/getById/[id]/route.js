import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
    const blogId = params.id;
    console.log(blogId);
    try {
        const response = await axios.get(`http://localhost:9000/blog/${blogId}`);
        return NextResponse.json({data: response.data}, {status: 200});
    } catch (error) {
        return NextResponse.json({error}, {status: 500});
    }
}