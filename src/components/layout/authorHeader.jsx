"use client";
import React, { useState } from "react";
import { FaBars } from "react-icons/fa6";
import { IoIosClose } from "react-icons/io";
import Link from "next/link";
import { MdLogout } from "react-icons/md";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";

export default function AuthorHeader() {
  const [menuVisible, setMenuVisible] = useState(false);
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

  return (
    <>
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
          <Link href={"/author"}>
            <li>Home</li>
          </Link>
          <Link href={"/author/createBlog"}>
            <li className="flex items-center gap-3 w-fit rounded-2xl shadow-sm py-1 px-6 text-md"><FaPlus /> NEW POST</li>
          </Link>
          <Link href={"/author/authorPost"}>
            <li>Posts</li>
          </Link>
        </ul>
      </div>
      <div className="flex justify-between items-center p-4 shadow text-xl font-medium">
        <div className="flex gap-4 items-center">
          <div className="md:hidden cursor-pointer">
            <FaBars size={24} onClick={toggleMenu} />
          </div>
          <h1 className="text-2xl font-bold text-gray-400">Blog</h1>
        </div>
        <ul className="gap-4 hidden md:flex items-center">
          <Link href={"/author"}>
            <li>Home</li>
          </Link>
          <Link href={"/author/createBlog"}>
            <li className="flex items-center gap-3 w-fit rounded-2xl shadow-sm py-1 px-6 text-md"><FaPlus /> NEW POST</li>
          </Link>
          <Link href={"/author/authorPost"}>
            <li>Posts</li>
          </Link>
        </ul>
        <div className="">
          <Link href={"/"}>
            <button className="bg-black text-white py-2 px-4 rounded-lg cursor-pointer">
              <MdLogout size={24} onClick={handleLogout} />
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

