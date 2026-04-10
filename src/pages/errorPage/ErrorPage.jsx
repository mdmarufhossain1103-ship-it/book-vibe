import React from "react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Error Code */}
        <h1 className="text-8xl font-extrabold mb-4">
          404
        </h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold mb-2">
          Oops! Page not found
        </h2>

        {/* Description */}
        <p className="text-gray-500 mb-6">
          The page you're looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => window.history.back()}
            className="px-5 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition text-white"
          >
            Go Back
          </button>

          <Link to={"/"}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition text-white"
          >
            Home
          </Link>
        </div>

        {/* Decorative element */}
        <div className="mt-10 opacity-30">
          <svg
            width="120"
            height="120"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="mx-auto"
          >
            <circle cx="60" cy="60" r="50" />
            <line x1="40" y1="40" x2="50" y2="50" />
            <line x1="80" y1="40" x2="70" y2="50" />
            <path d="M40 80 Q60 65 80 80" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;