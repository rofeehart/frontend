"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { GoDotFill } from "react-icons/go";

const MainPopularContent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("/api/fetchBlogs/popular");
      setData(res.data.data.blogs);
      console.log(res.data.data.blogs);
    }
    fetchData();
  }, []);
  return (
    <div className="rounded-lg w-full m-5 md:w-[80%] lg:ml-10 lg:w-[90%]">
      <h1 className="lg:ml-14 ml-6 font-medium text-[20px] md:text-xl lg:text-2xl mt-4 mb-2">
        Popular blog posts
      </h1>
      <div className="flex flex-wrap gap-4 p-4 justify-center">
        {data &&
          data.map((item, i) => {
            return (
              <Link key={i} href={`/${item._id}`}>
                <div
                  key={i}
                  className="border border-gray-300 w-60 sm:w-40 md:w-46 lg:w-70 rounded-lg"
                >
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
                      By {item.author.name} <GoDotFill className="text-[9px]" />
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

export default MainPopularContent;
