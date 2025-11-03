"use client";
import axios from "axios";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GoDotFill } from "react-icons/go";

const MainRecentContent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("/api/fetchBlogs/recent");
      console.log(res.data.data.blogs);
      setData(res.data.data.blogs);
    }
    fetchData();
  }, []);

  return (
    <div>
      <h1 className="lg:ml-14 ml-6 font-medium text-2xl mt-8">
        Recent blog posts
      </h1>
      <div className="flex flex-wrap gap-4 p-4 justify-center">
        {data &&
          data.map((item, i) => {
            const authorName = item.author
              ? item.author.name
              : "Unknown Author";
            return (
              <Link key={i} href={`/${item._id}`}>
                <div key={i} className="w-60 sm:w-40 md:w-60 lg:w-75 rounded-lg">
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
                      By {authorName} <GoDotFill className="text-[9px]" />
                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default MainRecentContent;
