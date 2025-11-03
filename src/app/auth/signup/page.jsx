"use client"
import Link from "next/link";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

const SignupPage = () => {
    const router = useRouter()
    const [data, setData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    })
    
    const [error, setError] = useState({
        isError: false,
        message: ""
    })

    useEffect(() => {
    if (data.confirmPassword !== "" && data.confirmPassword != data.password) {
      setError({
        isError: true,
        message: "Password and confirmPassword must be the same",
      });
    } else {
      setError({
        isError: false,
        message: "",
      });
    }
  }, [data]);

    async function handleSignUp(){
      try {
      const res = await axios.post("/api/auth/signup", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      console.log(res);
      setData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
      router.refresh();
      router.push("/");
    } catch (error) {
      console.log(error.response.data);
    }
    }

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-screen px-4 py-10 overflow-y-auto">
      <div className="border flex flex-col items-center w-full max-w-md p-8 sm:p-10 gap-8 rounded-lg shadow-sm">
        <h1 className="text-3xl font-medium">Sign Up</h1>
        <form className="flex flex-col items-center w-full">
          <input
            type="text"
            name="User name"
            required
            value={data.name}
            placeholder="Enter your name"
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
              setData({ ...data, name: e.target.value });
            }}
          />
          <input
            type="email"
            name="Email"
            required
            value={data.email}
            placeholder="Enter your email"
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
              setData({ ...data, email: e.target.value });
            }}
          />
          <input
            type="password"
            name="Password"
            placeholder="Enter your password"
            required
            value={data.password}
            minLength={8}
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
              setData({ ...data, password: e.target.value });
            }}
          />
          <input
            type="password"
            name="Confirm Password"
            placeholder="Confirm password"
            required
            value={data.confirmPassword}
            minLength={8}
            className="border-b text-gray-500 w-full mt-7 pb-2 outline-none"
            onChange={(e) => {
              setData({ ...data, confirmPassword: e.target.value });
            }}
          />
          <button className="mt-10 border p-4 rounded-4xl text-xl w-full outline-none cursor-pointer"
          onClick={() => {
            if (!error.isError) {
              handleSignUp();
            }
          }}
          >
            Sign up
          </button>
          <p className="mt-7 text-gray-500">
            Already have an account?{" "}
            <Link href={"/auth/login"}>
            <span className="text-blue-400">Log in</span>
            </Link>{" "}
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
