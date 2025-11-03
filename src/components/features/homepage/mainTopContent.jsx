"use client";
import axios from "axios";
import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const MainTopContent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const res = await axios.get("/api/fetchBlogs/showcase");
      setData(res.data.data.blogs);
      console.log(res.data.data.blogs);
    }
    fetchData();
  }, []);

  const scrollRef = useRef(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollInterval = 10000;

    const scroll = () => {
      const maxScroll = container.scrollWidth - container.clientWidth;
      const scrollAmount =
        window.innerWidth < 640 ? 280 : window.innerWidth < 1024 ? 450 : 650;
      if (container.scrollLeft >= maxScroll - 20) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    };

    const interval = setInterval(scroll, scrollInterval);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={scrollRef}
      className="overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth p-4"
    >
      <div className="flex gap-6">
        {data &&
          data.map((item, i) => {
            // Defensive check in case an author is not populated correctly
            const authorName = item.author
              ? item.author.name
              : "Unknown Author";
            return (
              <Link key={item._id} href={`/${item._id}`}>
                <div className="relative flex-shrink-0 min-w-[calc(100vw-2rem)] h-[500px] snap-center rounded-lg last:mr-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    priority={i < 2} // Prioritize loading the first couple of images
                    className="w-full h-[500px] object-cover rounded-2xl"
                  />
                  {/* Overlay for text */}
                  <div className="absolute bottom-0 left-0 w-full h-1/2 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white overflow-hidden rounded-b-2xl">
                    <div className="max-h-full overflow-y-auto space-y-2 break-words">
                      <h1 className="text-3xl line-clamp-2 lg:w-[70%] font-bold text-white">
                        {item.title}
                      </h1>
                      <p className="line-clamp-3 lg:w-[60%] my-4 text-white">
                        {item.blogContent}
                      </p>
                      <p className="text-sm text-gray-300">
                        By {authorName} on{" "}
                        {new Date(item.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
      </div>
    </div>
  );
};

export default MainTopContent;

{
  /*
    // first div
    <div
      ref={scrollRef}
      className="overflow-x-auto scrollbar-hide snap-x snap-mandatory whitespace-nowrap scroll-smooth p-4"
    >

        // second div
        <div className="flex gap-6">

            // card div
            <div
                  key={i}
                  className="relative flex-shrink-0 min-w-[calc(100vw-2rem)] h-[500px] snap-center rounded-lg"
                >

                // image
                  <Image
                    key={i}
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={400}
                    className="relative w-full h-[500px] object-cover rounded-lg"
                  />

                // overlay div
                <div className="absolute bottom-0 left-0 w-full h-1/2 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white overflow-hidden rounded-b-lg">

                <div className="max-h-full overflow-y-auto space-y-2 break-words">

                
                      <h1 className="text-3xl font-bold leading-tight drop-shadow-lg">{item.title}</h1>
                        <p className="text-base leading-relaxed drop-shadow-md line-clamp-2">{item.blogContent}</p>
                        <p className="text-sm text-gray-300 drop-shadow">
                            By {item.author} on{" "}


                             sm:min-w-[400px] md:min-w-[600px] lg:min-w-[1200px]

    */
}
