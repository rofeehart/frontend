import { NextResponse } from "next/server";
import axios from "axios";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function POST(request) {
  const store = await cookies();
  const token = store.get("author-auth")?.value;
  if (!token) {
    return NextResponse.json("Please login to like", { status: 400 });
  }

  const { payload } = await jwtVerify(
    token,
    new TextEncoder().encode(process.env.JWT_SECRET)
  );

  try {
    const { id } = await request.json();
    const response = await axios.post("http://localhost:9000/like", {
      from: payload.id,
      post: id,
    });

    return NextResponse.json(response.data, { status: 200 });
  } catch (error) {
    console.error("Error liking post:", error.response?.data || error.message);
    return NextResponse.json(
      { error: error.response?.data?.message || "Failed to like post" },
      { status: error.response?.status || 500 }
    );
  }
}







// import { NextResponse } from "next/server";
// import axios from "axios";
// import { cookies } from "next/headers";
// import { jwtVerify } from "jose";

// export async function POST(request) {
//   const store = await cookies();
//   const token = store.get("author-auth")?.value;
//   if (!token) {
//     return NextResponse.json("Please login to like", { status: 400 });
//   }

//   const { payload } = await jwtVerify(
//     token,
//     new TextEncoder().encode(process.env.JWT_SECRET)
//   );
//   try {
//     const { likes, id } = await request.json();
//     const found = likes.find((like) => like.from._id === payload.id);
//     let response;
//     if (found) {
//       response = await axios.delete("http://localhost:9000/like", {
//         data: { id: found._id },
//       });
//     } else {
//       response = await axios.put("http://localhost:9000/like", {
//         from: payload.id,
//         post: id,
//       });
//     }
//     return NextResponse.json({ data: response.data }, { status: 201 });
//   } catch (error) {
//     return NextResponse.json(
//       { error: error.message || "Failed to create like" },
//       { status: 500 }
//     );
//   }
// }
