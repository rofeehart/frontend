"use client"
import React from "react";
import {useState, useEffect} from "react"
import MainTopContent from "./mainTopContent";
import MainRecentContent from "./mainRecentContent";
import MainPopularContent from "./mainPopularContent";
import MainTopAuthorsContent from "./mainTopAuthorsContent";

const Main = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-700 text-lg font-medium">Loading blog data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-20">
      <MainTopContent />
      <MainRecentContent />
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center">
        <MainPopularContent />
        <MainTopAuthorsContent />
      </div>
    </div>
  );
};

export default Main;

// popular blogs
// recent blogs
// categories
// top authors
// subscribe to newsletter
// footer
// about us
// contact us
// terms and conditions
// privacy policy
// cookie policy
// disclaimer
// write for us
// advertise with us
// sitemap
// careers
// press
// help center
// community guidelines
// accessibility
