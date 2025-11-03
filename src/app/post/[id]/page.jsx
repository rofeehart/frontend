"use client";
import { useEffect, useState } from "react";
import Header from "@/components/layout/header";
import Image from "next/image";
import axios from "axios";
import { useParams } from "next/navigation";
import { GoDotFill } from "react-icons/go";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { MdMoreHoriz } from "react-icons/md";
import MoreOptions from "@/components/features/moreOptions/main";

const Page = () => {
  const params = useParams();
  const id = params.id;
  const [data, setData] = useState(null);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [moreOptions, setMoreOptions] = useState(false);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get(`/api/getById/${id}`);
      console.log(res.data.data.blog);
      setData(res.data.data.blog);
    }
    fetchData();
  }, [id]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    // setLoading(true);

    if (!comment.trim()) {
      return;
    }

    if (!data?.author) {
      return;
    }
    // setLoading(true);

    try {
      const res = await axios.post("/api/comments", {
        content: comment,
        post: data._id,
      });

      // ✅ Add new comment to local state (to update UI instantly)
      setData((prev) => ({
        ...prev,
        comments: [res.data.data, ...(prev.comments || [])],
      }));

      setComment("");
    } catch (error) {
      console.error("Error posting comment:", error);
      alert(error.response?.data?.message || "Failed to post comment.");
    } finally {
      setLoading(false);
    }
  };

  async function handleLikeEvent() {
    if (!data) return;

    try {
      const res = await axios.post("/api/likes", { id: data._id });

      console.log(res.data.message); // "Like successful" or "Dislike successful"

      // ✅ Update the local state instantly
      setData((prev) => ({
        ...prev,
        likes: res.data.likes,
      }));
    } catch (error) {
      console.error("Error liking post:", error);
      alert(error.response?.data?.message || "Failed to like post.");
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p>Loading blog data...</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <div className="mt-20 lg:mx-40 md:mx-15 mx-5 my-5 flex flex-col justify-center relative">
        {data?.image && (
          <div className="">
            <h1 className="text-[33px] md:text-[63px] font-medium md:font-bold mb-20 md:mb-10">
              {data.title}
            </h1>
            <p className="flex items-center gap-1 mb-5">
              By {data.author ? data.author.name : "Unknown Author"}{" "}
              <GoDotFill className="text-[9px]" />
              {new Date(data.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <Image
              src={data.image}
              alt="Blog image"
              width={600}
              height={400}
              className="w-full h-fit mb-10"
            />
            <p className="whitespace-pre-wrap leading-relaxed">
              {data.blogContent}
            </p>
            <form className="flex items-center gap-4 mt-4">
              <button
                type="button"
                className="flex items-center gap-2"
                onClick={handleLikeEvent}
              >
                {data.likes && data.likes.length > 0 ? (
                  <FaHeart className="text-2xl text-red-500 cursor-pointer transition-colors" />
                ) : (
                  <FaRegHeart className="text-2xl text-gray-500 cursor-pointer transition-colors" />
                )}
                {(data.likes.length && data.likes.length) || 0}
              </button>
              <button
                type="button"
                className="text-3xl cursor-pointer"
                onClick={() => {
                  setMoreOptions(true);
                }}
              >
                <MdMoreHoriz />
              </button>
            </form>
            {moreOptions && (
              <MoreOptions
                setMoreOptions={setMoreOptions}
                id={data._id}
                data={data && data}
              />
            )}
            <div className="mt-10 p-5 rounded-2xl border flex flex-col gap-5">
              <h2 className="text-lg font-semibold">
                Comments {data.comments.length && `(${data.comments.length})`}
              </h2>
              <div className="flex flex-col gap-3 max-h-60 overflow-y-auto">
                {data.comments.length === 0 ? (
                  <p>No comments yet</p>
                ) : (
                  data.comments.map((c, index) => {
                    console.log(c);
                    return (
                      <div
                        key={c._id || index}
                        className=" flex items-start gap-3"
                      >
                        <p className="text-xl font-bold border p-2 rounded-[50%] w-10 h-10 flex items-center justify-center">
                          {c.from?.name
                            ? c.from.name.charAt(0).toUpperCase()
                            : "?"}
                        </p>
                        <div>
                          <p className="font-medium text-sm">
                            {c.from?.name || "Unknown"}
                          </p>
                          <p className="text-md font-medium">{c.content}</p>
                          <p className="text-xs">
                            {new Date(c.createdAt)
                              .toLocaleDateString("en-US", {
                                month: "numeric",
                                day: "numeric",
                              })
                              .replace(/\//g, "-")}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
              <form
                onSubmit={handleCommentSubmit}
                className="flex gap-2 items-center w-full border rounded-2xl"
              >
                <input
                  type="text"
                  placeholder="Add comment..."
                  required
                  className=" flex-1 p-2 outline-none"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  disabled={loading}
                />
                <button
                  type="submit"
                  className="p-2 cursor-pointer px-4 bg-blue-500 text-white rounded-2xl disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Page;
