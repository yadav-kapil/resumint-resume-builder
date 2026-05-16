import React from "react";
import { Link } from "react-router";
import { FiAlertTriangle } from "react-icons/fi";
import { HiArrowLeft } from "react-icons/hi";

const Error = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-indigo-50 px-6">
      <div className="max-w-xl w-full text-center">
        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center shadow-md">
            <FiAlertTriangle className="text-indigo-600 text-5xl" />
          </div>
        </div>

        {/* 404 */}
        <h1 className="mt-8 text-7xl md:text-8xl font-extrabold text-indigo-600 tracking-tight">
          404
        </h1>

        {/* Heading */}
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-800">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-4 text-slate-600 text-base md:text-lg leading-relaxed">
          Sorry, the page you’re looking for doesn’t exist or may have been
          moved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition shadow-md shadow-indigo-200"
          >
            <HiArrowLeft className="text-lg" />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 rounded-xl border border-slate-300 hover:border-indigo-300 hover:bg-white transition text-slate-700"
          >
            Go Back
          </button>
        </div>

        {/* Bottom Text */}
        <p className="mt-10 text-sm text-slate-400">
          Resumint • AI Resume Builder
        </p>
      </div>
    </div>
  );
};

export default Error;