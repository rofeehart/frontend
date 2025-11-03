"use client";
import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import Link from "next/link";
import { MdLogout } from "react-icons/md";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";

export default function Header() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [author, setAuthor] = useState(null);

  const toggleMenu = () => {
    setMenuVisible(!menuVisible);
  };

  async function handleLogout() {
    try {
      const res = await axios.post("/api/logout", "")
      console.log(res)
      window.location.href = "/"
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    async function fetchAuthor() {
      try {
        const res = await axios.get("/api/blogs/userblog");
        setAuthor(res.data.author || null);
      } catch (error) {
        console.error("Error fetching user blogs:", error.response?.data || error.message);
      }
    }
    fetchAuthor();
  }, []);

  return (
    <div className="fixed top-0 z-30 w-full">
      {menuVisible && (
        <div className="fixed inset-0 z-40" onClick={toggleMenu}></div>
      )}

      <div
        className={`fixed top-0 left-0 w-[70%] h-full bg-white z-50 shadow-2xl transition-all duration-500
          ${menuVisible ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex justify-between items-center p-4 text-xl font-medium">
          <h1>Menu</h1>
          <IoIosClose
            size={34}
            className="cursor-pointer"
            onClick={toggleMenu}
          />
        </div>
        <ul className="flex flex-col gap-4 p-4 text-lg font-medium">
          <Link href={"/"}>
            <li>Home</li>
          </Link>
          <Link href={"/createBlog"}>
            <li className="flex items-center gap-3 w-fit rounded-2xl shadow-sm py-1 px-6 text-md"><FaPlus /> NEW POST</li>
          </Link>
          <Link href={"/post"}>
            <li>Posts</li>
          </Link>
        </ul>
      </div>
      <div className="flex justify-between items-center p-4 bg-white shadow text-xl font-medium">
        <div className="flex gap-4 items-center">
          <div className="md:hidden cursor-pointer">
            <FaBars size={24} onClick={toggleMenu} />
          </div>
         <div className = "flex items-center gap-3">
           <Link href="/post">
            <h2 className="font-medium text-2xl bg-gray-500 text-white w-10 h-10 rounded-[50%] flex items-center justify-center">
              {author?.name ? author.name.charAt(0).toUpperCase() : "?"}
            </h2>
          </Link>
          <h1 className="text-2xl font-bold text-gray-400">Blog</h1>
         </div>
        </div>
        <ul className="gap-6 hidden md:flex items-center text-lg font-medium">
          <Link href={"/"}>
            <li>Home</li>
          </Link>
          <Link href={"/createBlog"}>
            <li className="flex items-center gap-3 w-fit rounded-2xl shadow-sm py-1 px-6 text-md"><FaPlus /> NEW POST</li>
          </Link>
          <Link href={"/post"}>
            <li>Posts</li>
          </Link>
        </ul>
        <div className="">
          <Link href={"/auth/login"}>
            <button className=" py-2 px-4 cursor-pointer">
              <MdLogout size={24} onClick={handleLogout} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};
