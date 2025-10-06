import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center mt-20 px-4 text-center text-gray-800">
      <img
        src={assets.header_img}
        alt="header_img"
        className="w-36 h-36 rounded-full mb-6"
      />

      <h1 className="text-3xl sm:text-5xl font-semibold mb-4">
        Welcome to AskAlpha
      </h1>
      <p className="mb-8 max-w-2xl text-lg">
        Unlock powerful stock analysis with AI. Get instant insights, comprehensive reports, and reliable sources for informed investment decisions.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/login')}
          className="bg-indigo-600 text-white rounded-full px-8 py-2.5 hover:bg-indigo-700 transition-all"
        >
          Get Started
        </button>
        <button
          onClick={() => navigate('/askalpha')}
          className="border border-gray-500 rounded-full px-8 py-2.5 hover:bg-gray-100 transition-all"
        >
          Try Demo
        </button>
      </div>
    </div>
  );
};

export default Header;
