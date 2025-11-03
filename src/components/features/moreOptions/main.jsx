"use client";
import { useState, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Link from "next/link";

const MoreOptions = ({ setMoreOptions, id }) => {
  const router = useRouter();
  const [visible, setVisible] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    // Trigger the slide animation after mount
    const timer = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    // Trigger slide-out
    setVisible(false);

    // Wait for animation to finish before unmounting
    setTimeout(() => {
      setMoreOptions(false);
    }, 300); // match your `duration-300`
  };

  async function deleteBlog() {
    try {
      const res = await axios.delete(`/api/deleteBlog/${id}`);
      console.log(res);
      router.refresh();
      router.push("/post");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div
      className="absolute left-0 w-full h-1/5 z-20"
      onClick={() => {
        handleClose();
      }}
    >
      <div
        className={`relative min-h-[200px] bg-gray-800 text-white py-3 px-4 flex flex-col justify-center text-center rounded-xl w-56 text-lg shadow-xl
          transition-all duration-300 ease-out transform
          ${visible ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {!showConfirm ? (
          <>
            <h1 className="pb-2 mb-2 border-b">More Options</h1>
            <Link href={`/edit/${id}`}>
              <p className="pb-2 mb-2 border-b cursor-pointer">Edit</p>
            </Link>
            <button
              type="button"
              className="pb-2 mb-2 border-b cursor-pointer"
              onClick={() => setShowConfirm(true)}
            >
              Delete
            </button>
            <button
              className="cursor-pointer"
              type="button"
              onClick={handleClose}
            >
              Cancel
            </button>
          </>
        ) : (
          <div className="absolute inset-0 bg-gray-900 bg-opacity-95 rounded-xl flex flex-col items-center justify-center gap-3">
            <p>Are you sure?</p>
            <div className="flex gap-3 items-center justify-center">
              <button
                type="button"
                className="bg-red-500 rounded-2xl w-20 p-2 cursor-pointer"
                onClick={() => setShowConfirm(false)}
              >
                No
              </button>
              <button
                type="button"
                className="bg-green-500 rounded-2xl w-20 p-2 cursor-pointer"
                onClick={deleteBlog}
              >
                Yes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoreOptions;
