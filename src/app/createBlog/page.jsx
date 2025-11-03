"use client";
import { useState } from "react";
import axios from "axios";
import Header from "@/components/layout/header";
import { useRouter } from "next/navigation";

const CreateBlogPage = () => {
  const router = useRouter();
  const [body, setBody] = useState({
    title: "",
    image: "",
    blogContent: "",
    author: "",
  });

  async function postData() {
    const apiUrl = "/api/blogs/create";
    await axios.post(apiUrl, body);
    router.push("/post");
  }

  return (
    <div>
      <Header />
      <div className="flex flex-col w-full justify-center h-screen mt-15 md:mt-25 items-center ">
        <div className="w-80 sm:w-120 md:w-150 lg:w-200 p-4 shadow-2xl rounded-2xl">
          <h1 className="text-xl md:text-2xl lg:text-3xl">Upload a new blog</h1>
          <form
            className=" p-4 flex flex-col gap-4 rounded"
            onSubmit={(e) => {
              e.preventDefault();
              postData();
            }}
          >
            <input
              type="text"
              placeholder="Title"
              required
              name="blog-title"
              className="bg-gray-200 p-2 w-full rounded"
              onChange={(e) => {
                setBody({ ...body, title: e.target.value });
              }}
            />
            <input
              type="text"
              placeholder="Type your image url"
              className="bg-gray-200 p-2 rounded"
              required
              name="blog-image"
              onChange={(e) => {
                setBody({ ...body, image: e.target.value });
              }}
            />
            <textarea
              name="blog-content"
              id=""
              cols="30"
              rows="10"
              placeholder="Type in your blog..."
              className="bg-gray-200 p-2 rounded"
              required
              onChange={(e) => {
                setBody({ ...body, blogContent: e.target.value });
              }}
            ></textarea>
            <button className="rounded text-2xl text-white p-4 bg-blue-700">
              Post
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateBlogPage;
