"use client";

import Footer from "@/app/Footer";
import Link from "next/link";
import Image from "next/image";

// ✅ Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";


// ✅ Swiper styles
import "swiper/css";
import "swiper/css/navigation";

export default function StreamingVideosPage() {
  const videos = [
    { img: "/assets/img/jo-video-1.jpg", title: "Smiley woman pop party studio medium shot", info: "@facebook" },
    { img: "/assets/img/jo-video-2.jpg", title: "Smiley woman pop party studio medium shot", info: "@facebook" },
    { img: "/assets/img/jo-video-3.jpg", title: "Smiley woman pop party studio medium shot", info: "@facebook" },
    { img: "/assets/img/jo-video-4.jpg", title: "Smiley woman pop party studio medium shot", info: "@facebook" },
    { img: "/assets/img/jo-video-5.jpg", title: "Smiley woman pop party studio medium shot", info: "@facebook" },
  ];

  return (
    <>
      <main>
        {/* BREADCRUMB */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Streaming Videos</h1>
            <ul className="jo-breadcrumb-nav">
              <li><Link href="#">Home</Link></li>
              <li><span>/</span></li>
              <li className="current-page">Streaming Videos</li>
            </ul>

            <div className="jo-circle-box">
              <span className="circle-1">
                <Image src="/assets/img/social-icon-1.png" alt="Social Media Icon" width={50} height={50} />
              </span>
              <span className="circle-2">
                <Image src="/assets/img/social-icon-2.png" alt="Social Media Icon" width={50} height={50} />
              </span>
              <span className="circle-3">
                <Image src="/assets/img/social-icon-3.png" alt="Social Media Icon" width={50} height={50} />
              </span>
              <span className="circle-4">
                <Image src="/assets/img/social-icon-4.png" alt="Social Media Icon" width={50} height={50} />
              </span>
            </div>
          </div>
        </section>

        {/* ✅ VIDEOS SLIDER (React Swiper, no useEffect needed) */}
         <div className="jo-inner-main-content overflow-hidden">
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{
              nextEl: ".jo-inner-videos-slider-nav .next",
              prevEl: ".jo-inner-videos-slider-nav .prev",
            }}
            spaceBetween={24}
            slidesPerView={3}
            autoplay={{
              delay: 2000,  
              disableOnInteraction: false, 
              pauseOnMouseEnter: true, 
            }}
            loop={true} 
            breakpoints={{
              320: { slidesPerView: 1, spaceBetween: 12 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="jo-inner-videos-slider overflow-visible"
          >
{videos.map((video, i) => (
  <SwiperSlide key={i} className="p-2">
    <div className="jo-video-card jo-inner-video-card shadow-lg rounded-lg overflow-hidden relative">
      {/* ✅ Video Thumbnail */}
      <Image
        src={video.img}
        alt="Video Thumbnail"
        width={400}
        height={250}
        className="jo-video-card__img w-full h-auto"
      />

      {/* ✅ Play button anchored bottom-left above text */}
      <Link
        href="https://youtu.be/vc3WCrgYpF0"
        data-fslightbox="videos"
        className="jo-video-card__btn flex items-center justify-center 
                   w-10 h-10 bg-red-500 text-white rounded-full hover:bg-red-600
                   absolute bottom-20 left-3 z-20"
      >
        ▶
      </Link>

      {/* ✅ Text content at very bottom */}
      <div className="jo-video-card__txt absolute bottom-0 left-0 w-full 
                      p-3 bg-gradient-to-t from-black/70 to-transparent text-white">
        <h5 className="mb-1">
          <Link href="/streaming/video-details" className="jo-video-card__title text-white">
            {video.title}
          </Link>
        </h5>
        <div className="tt-video__infos jo-video-card__infos text-gray-300 text-sm">
          <span>{video.info}</span>
        </div>
      </div>
    </div>
  </SwiperSlide>
))}



          </Swiper>

          {/* slider nav */}
          <div className="jo-inner-videos-slider-nav flex justify-center items-center gap-4 mt-6">
            <button className="prev bg-gray-200 p-2 rounded-full hover:bg-gray-300">←</button>
            <button className="next bg-gray-200 p-2 rounded-full hover:bg-gray-300">→</button>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
