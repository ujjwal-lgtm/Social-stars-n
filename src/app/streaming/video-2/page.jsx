"use client";

import Footer from "@/app/Footer";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

// ✅ Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
//import { Navigation, Pagination, Autoplay, EffectFade } from "swiper"; // ✅ fixed
import { Autoplay, FreeMode, Pagination } from "swiper/modules";

// ✅ Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function StreamingVideosPage() {
  const tabs = [
    { key: "all", label: "All Videos" },
    { key: "lifestyle", label: "Lifestyle" },
    { key: "fashion", label: "Fashion" },
    { key: "beauty", label: "Beauty" },
    { key: "fitness-health", label: "Fitness & Health" },
    { key: "recipe-videos", label: "Recipe Videos" },
    { key: "travel", label: "Travel" },
  ];

  const [isPremium, setIsPremium] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  // ✅ sample video data
  const videos = [
    {
      id: 1,
      title: "Smiley woman pop party studio",
      category: "lifestyle",
      premium: false,
      img: "/assets/img/jo-video-1.jpg",
    },
    {
      id: 2,
      title: "Fashion runway backstage",
      category: "fashion",
      premium: true,
      img: "/assets/img/jo-video-2.jpg",
    },
    {
      id: 3,
      title: "Makeup beauty tutorial",
      category: "beauty",
      premium: false,
      img: "/assets/img/jo-video-3.jpg",
    },
    {
      id: 4,
      title: "Yoga fitness morning routine",
      category: "fitness-health",
      premium: true,
      img: "/assets/img/jo-video-4.jpg",
    },
  ];

  const filteredVideos = videos.filter((video) => {
    const matchesTab = activeTab === "all" || video.category === activeTab;
    const matchesPremium = isPremium ? video.premium : !video.premium;
    return matchesTab && matchesPremium;
  });
const videos1 = [
  { id: 1, title: "Smiley woman pop party studio", category: "lifestyle", premium: false, img: "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 2, title: "Fashion runway backstage", category: "fashion", premium: true, img: "/assets/img/jo-video-2.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 3, title: "Makeup beauty tutorial", category: "beauty", premium: false, img: "/assets/img/jo-video-3.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 4, title: "Yoga fitness morning routine", category: "fitness-health", premium: true, img:  "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 5, title: "Travel vlog Bali", category: "travel", premium: false, img:  "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 6, title: "Healthy recipes quick meals", category: "recipe-videos", premium: false, img:  "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 7, title: "Street fashion trends", category: "fashion", premium: true, img:  "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  { id: 8, title: "Morning skincare routine", category: "beauty", premium: false, img:  "/assets/img/jo-video-1.jpg", url: "https://youtu.be/vc3WCrgYpF0" },
  
];

  return (
    <>
      <main>
        {/* BREADCRUMB */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Streaming Videos</h1>
            <ul className="jo-breadcrumb-nav">
              <li>
                <Link href="#">Home</Link>
              </li>
              <li>
                <span>/</span>
              </li>
              <li className="current-page">Streaming Videos</li>
            </ul>

            <div className="jo-circle-box">
              <span className="circle-1">
                <Image
                  src="/assets/img/social-icon-1.png"
                  alt="Social Media Icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-2">
                <Image
                  src="/assets/img/social-icon-2.png"
                  alt="Social Media Icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-3">
                <Image
                  src="/assets/img/social-icon-3.png"
                  alt="Social Media Icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-4">
                <Image
                  src="/assets/img/social-icon-4.png"
                  alt="Social Media Icon"
                  width={50}
                  height={50}
                />
              </span>
            </div>
          </div>
        </section>

        {/* VIDEOS */}
        <div className="jo-inner-main-content py-8">
          <div className="jo-container mx-auto max-w-6xl">
            {/* Filter toggle + category tabs */}
            <div className="flex flex-col items-center mb-6 gap-4">
              {/* Switch toggle */}
              <div className="jo-videos-filter-toggle">
                <label className="jo-videos-toggle-switch flex items-center gap-2">
                  <input
                    type="checkbox"
                    hidden
                    checked={isPremium}
                    onChange={() => setIsPremium(!isPremium)}
                  />
                  <span className="toggle-label free flex items-center gap-1">
                    <i className="flaticon-play"></i> Free Videos
                  </span>
                  <span className="slider mx-2"></span>
                  <span className="toggle-label premium flex items-center gap-1">
                    <i className="flaticon-premium-quality"></i> Premium Videos
                  </span>
                </label>
              </div>

              {/* Tabs */}
              <div className="jo-inner-videos-filter-nav flex flex-wrap justify-center gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.key}
                    data-tab={tab.key}
                    className={`px-4 py-1 rounded border ${
                      activeTab === tab.key
                        ? "bg-gradient-to-r from-red-500 to-orange-400 text-black font-medium"
                        : "border-red-400 text-red-500"
                    }`}
                    onClick={() => setActiveTab(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Video grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="w-full rounded-lg overflow-hidden bg-white shadow-lg"
                >
                  {/* Image with center play button */}
                  <div className="relative overflow-hidden h-[250px]">
                    <div className="transition-transform duration-300 hover:scale-105 w-full h-full">
                      <Image
                        src={video.img}
                        alt={video.title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Play button */}
                    <a
                      href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                        <i className="flaticon-play text-red-500 text-xl"></i>
                      </div>
                    </a>
                  </div>

                  {/* Text content */}
                  <div className="p-3">
                    <h5 className="text-sm font-medium text-gray-800">
                      {video.title}
                    </h5>
                    <div className="">
                      <span>@facebook</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Big Video Swiper */}
            <div className="relative mt-3">
              {/* ✅ Optimized Next.js Image */}
              <Image
                src="/assets/img/video-big-2.png" // Place inside public/assets/img
                alt="Video Thumbnail"
                width={800} // Adjust width & height according to your image
                height={450}
                className="jo-video-card__img"
              />

              {/* ✅ Video Link */}
              <Link
                href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg"
                data-fslightbox="videos"
                className="jo-video-card__btn"
              >
                <i className="flaticon-play"></i>
              </Link>
            </div>
          </div>
        </div>
{/* start */}
   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 ml-3 mr-3">
  {videos1.map((video) => (
    <div
                  key={video.id}
                  className="w-full rounded-lg overflow-hidden bg-white shadow-lg"
                >
                  {/* Image with center play button */}
                  <div className="relative overflow-hidden h-[300px]">
                    <div className="transition-transform duration-300 hover:scale-105 w-full h-full">
                      <Image
                        src={video.img}
                        alt={video.title}
                        width={400}
                        height={250}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Play button */}
                    <a
                      href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md">
                        <i className="flaticon-play text-red-500 text-xl"></i>
                      </div>
                    </a>
                  </div>

                  {/* Text content */}
                  <div className="p-3">
                    <h5 className="text-sm font-medium text-gray-800">
                      {video.title}
                    </h5>
                    <div className="">
                      <span>@facebook</span>
                    </div>
                  </div>
                </div>
  ))}
</div>


      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
