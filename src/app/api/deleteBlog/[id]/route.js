import axios from "axios";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
    const blogId = params.id;
    try {
        const response = await axios.delete(`http://localhost:9000/blog/${blogId}`);
        return NextResponse.json({data: response.data}, {status: 200});
    } catch (error) {
        return NextResponse.json({error}, {status: 500});
    }
}