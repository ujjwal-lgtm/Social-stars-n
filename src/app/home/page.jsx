"use client";
import Link from "next/link";
import Image from "next/image";


export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-orange-200 to-yellow-100">
     

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between px-12 py-20">
        {/* Left Side Text */}
        <div className="max-w-lg">
          <p className="text-5xl font-bold leading-snug">
            I'm <span className="text-pink-600">Linda</span> Susan <br />
            Beauty & Lifestyle <br /> Influencer
          </p>
          <div className="flex gap-4 mt-6">
            <button className="px-5 py-2 bg-pink-500 text-white rounded-md shadow hover:bg-pink-600">
              About Me
            </button>
            <button className="px-5 py-2 border border-gray-500 text-gray-700 rounded-md hover:bg-gray-100">
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="relative mt-10 md:mt-0">
          <Image
            src="https://via.placeholder.com/400x400"
            alt="Influencer"
            width={400}
            height={400}
            className="rounded-lg shadow-lg"
          />
          {/* Followers Badge */}
          <span className="absolute top-6 right-6 bg-white shadow-lg px-3 py-1 rounded-full text-pink-600 font-semibold">
            74K Followers
          </span>
          {/* Dummy Like Icons */}
          <span className="absolute -top-4 -left-6 bg-white px-3 py-1 rounded-full shadow text-sm">
            Bryan has liked ❤️
          </span>
          <span className="absolute bottom-6 -left-8 bg-white px-3 py-1 rounded-full shadow text-sm">
            Bryan has liked ❤️
          </span>
        </div>
      </section>
    </div>
  );
}
