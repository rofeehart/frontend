"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { GoDotFill } from "react-icons/go";

const MainTopAuthorsContent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("/api/fetchBlogs/topAuthors");
      console.log(res.data.data.data);
      setData(res.data.data.data);
    }
    fetchData();
  }, []);

  return (
    <div className=" w-[90%] md:w-90 lg:w-100 rounded-lg m-5 md:mr-6 lg:mr-12 md:ml-0 p-4">
      <h1 className="font-medium text-[20px] md:text-xl lg:text-2xl mb-2">
        Top Authors Post
      </h1>
      {data &&
        data.map((item, i) => {
          return (
            <Link key={i} href={`/${item.posts[0]._id}`}>
              <div className="border border-gray-300 mb-5 rounded-lg w-full p-2">
                <div className="flex items-center gap-5 w-full">
                  <span className="text-xl font-bold text-gray-400">
                    {i + 1}.
                  </span>
                  <div key={i}>
                    <h1 className="font-medium text-lg md:text-sm lg:text-lg mb-2 line-clamp-1">
                      {item.posts[0].title}
                    </h1>
                    <p className="text-[12px] md:text-sm flex items-center gap-1">
                      By {item.posts[0].author.name}{" "}
                      <GoDotFill className="text-[9px]" />
                      {new Date(item.posts[0].createdAt).toLocaleDateString(
                        "en-US",
                        {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
    </div>
  );
};

export default MainTopAuthorsContent;
