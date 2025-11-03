// export async function GET() {
//   try {
//     const cookieStore = cookies();
//     const token = cookieStore.get("author-auth")?.value;

//     if (!token) {
//       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
//     }

//     const { payload } = await jwtVerify(
//       token,
//       new TextEncoder().encode(process.env.JWT_SECRET)
//     );

//     // Handle backend errors gracefully
//     const res = await axios.get("http://localhost:9000/author/profile", {
//       params: { id: payload.id },
//       validateStatus: () => true,
//     });

//     if (res.status >= 400) {
//       console.error("Backend error:", res.data);
//       return NextResponse.json(
//         { message: res.data.message || "Backend error" },
//         { status: res.status }
//       );
//     }

//     return NextResponse.json(res.data, { status: 200 });
//   } catch (error) {
//     console.error("API route error:", error);
//     return NextResponse.json(
//       { error: error.message || "An error occurred" },
//       { status: 500 }
//     );
//   }
// }