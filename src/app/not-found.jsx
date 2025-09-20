"use client";

import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-6">
      {/* 404 Image */}
      <Image
        src="/assets/img/404.png" 
        alt="404 Not Found"
        width={400}
        height={400}
        priority
      />

      {/* Text */}
      <h1 className="mt-6 text-4xl font-bold text-gray-800">Page Not Found</h1>
      <p className="mt-2 text-gray-600">
        Sorry, the page you are looking for doesn’t exist.
      </p>

      {/* Back to Home button */}
      <Link
        href="/"
        className="mt-6 inline-block px-6 py-3 bg-pink-500 text-white rounded-lg shadow hover:bg-pink-600 transition"
      >
        Go Home
      </Link>
    </div>
  );
}
