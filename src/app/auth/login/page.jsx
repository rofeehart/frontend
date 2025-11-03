"use client";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginPage = () => {
  const router = useRouter();
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState({
    isError: false,
    message: "",
  });

  async function handleLogIn() {
    try {
      const res = await axios.post("/api/auth/login", data);
      console.log(res);
      router.refresh();
      router.push("/");
    } catch (error) {
      console.log(error.message);
    }
  }
  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 py-10 overflow-y-auto">
      <div className="border flex flex-col items-center w-full max-w-md p-8 sm:p-10 gap-8 rounded-lg shadow-sm">
        <h1 className="text-3xl font-medium">Log in</h1>
        <form className="flex flex-col items-center w-full"
        onSubmit={(e) => {
          e.preventDefault();
          handleLogIn();
        }}
        >
          <input
            type="email"
            name="Email"
            value={data.email}
            required
            placeholder="Email"
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
            setData({ ...data, email: e.target.value });
          }}
          />
          <input
            type="password"
            name="Password"
            placeholder="Password"
            value={data.password}
            required
            minLength={8}
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
            setData({ ...data, password: e.target.value });
          }}
          />
          <button className="mt-10 border p-4 rounded-4xl text-xl w-full outline-none cursor-pointer">
            Log in
          </button>
          <p className="mt-7 text-gray-500">
            Don't have an account?{" "}
            <Link href={"/auth/signup"}>
            <span className="text-blue-400">Sign up</span>
            </Link>{" "}
          </p>
        </form>
      {error.isError && <span>{error.message}</span>}
      </div>
    </div>
  );
}

export default LoginPage