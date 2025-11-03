"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";

const EditBlog = () => {
  const router = useRouter()
  const {id} = useParams()
  const [body, setBody] = useState({
    title: "",
    image: "",
    blogContent: "",
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlog() {
      try {
        const res = await axios.get(`/api/getById/${id}`);
        const blog = res.data?.data?.blog || res.data;
        setBody({
          title: blog.title || "",
          image: blog.image || "",
          blogContent: blog.blogContent || "",
        });
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    }
    if (id) fetchBlog();
  }, [id]);

    async function updateBlog() {
      try {
        await axios.put(`/api/updateBlog/${id}`, body);
        router.push(`/post/${id}`);
      } catch (error) {
        console.log(error);
      }
    }

    if (loading) {
    return (
      <div className="flex flex-col gap-3 justify-center items-center h-screen">
          <div className = "w-10 h-10 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
      <div>
        <div className="flex flex-col w-full justify-center h-screen items-center ">
          <div className="w-80 sm:w-100 md:w-150 lg:w-200 p-4 shadow-2xl rounded-2xl">
            <h1 className="text-xl md:text-2xl lg:text-3xl">Update your blog</h1>
            <form
              className=" p-4 flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                updateBlog();
              }}
            >
              <input
                type="text"
                placeholder="Title"
                required
                value={body.title || ""}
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
                value={body.image || ""}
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
                value={body.blogContent || ""}
                onChange={(e) => {
                  setBody({ ...body, blogContent: e.target.value });
                }}
              ></textarea>
              <button type = "submit" className="rounded text-2xl text-white p-4 bg-blue-700 cursor-pointer">
                Update
              </button>
            </form>
          </div>
        </div>
      </div>
    );
};

export default EditBlog;
