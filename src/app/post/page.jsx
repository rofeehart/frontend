"use client";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GoDotFill } from "react-icons/go";
import Header from "@/components/layout/header";

const PostPage = () => {
  const [data, setData] = useState([]);
  const [author, setAuthor] = useState(null);
  const [postCount, setPostCount] = useState(0);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
  async function fetchData() {
    try {
      const res = await axios.get("/api/blogs/userblog");
      console.log("Server response:", res.data);
      setData(res.data.blogs || []);
      setAuthor(res.data.author || null);
      setPostCount(res.data.count || 0);
    } catch (error) {
      console.error("Error fetching user blogs:", error.response?.data || error.message);
    }
  }
  fetchData();
}, []);

  useEffect(()=>{
    const timer = setTimeout(()=>{
      setLoading(false)
    }, 1500)

    return () => clearTimeout(timer)
  },[]);

  if (loading) {
    return(
      <div className="flex justify-center items-center h-screen bg-gray-50">
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-700 text-lg font-medium">Loading blog data...</p>
      </div>
    </div>
    );
  }

  return (
    <>
      <Header />
      <div className=" mt-18">
        <div className="flex items-center gap-3 mb-10 p-4">
          <Link href="/createBlog">
            <h2 className="font-medium text-2xl bg-gray-500 text-white w-15 h-15 rounded-[50%] flex items-center justify-center">
              {author?.name ? author.name.charAt(0).toUpperCase() : "?"}
            </h2>
          </Link>
          <div>
            <h1 className="font-medium text-2xl">{author?.name}</h1>
            <p>{postCount} Posts</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 p-4 justify-center">
          {data.length > 0 ? (
            data.map((item, i) => {
              return (
                <Link key={i} href={`/post/${item._id}`}>
                  <div key={i} className="w-40 md:w-60 lg:w-75 rounded-lg">
                    <Image
                      key={i}
                      src={item.image}
                      alt={item.image}
                      width={400}
                      height={400}
                      className="rounded-lg w-full h-28 md:h-38 lg:h-48 object-cover"
                    />
                    <div className=" mt-2">
                      <h1 className="font-medium text-[15px] md:text-xl lg:text-2xl h-11 md:h-14 lg:h-16 line-clamp-2">
                        {item.title}
                      </h1>
                      <p className="line-clamp-2 lg:text-[15px] md:text-md text-[12px] my-2">
                        {item.blogContent}
                      </p>
                      <p className="text-[12px] md:text-sm flex items-center gap-1 h-10 md:h-13">
                        By {item.author ? item.author.name : "Unknown Author"}{" "}
                        <GoDotFill className="text-[9px]" />
                        {new Date(item.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric"
                        })}
                      </p>
                    </div>
                  </div>
                </Link>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center gap-4">
              <h2 className="text-2xl font-medium">Create your first blog</h2>
              <Link href={"/createBlog"}>
                <button className="text-white py-2 px-4 rounded-lg bg-blue-800 cursor-pointer">
                  Create
                </button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PostPage;
