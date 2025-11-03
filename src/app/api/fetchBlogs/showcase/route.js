import axios from "axios";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const res = await axios.get("http://localhost:9000/blog/showcase");
        return NextResponse.json({data: res.data}, {status: 200});
    } catch (error) {
        return NextResponse.json({error}, {status: 500});
    }
}