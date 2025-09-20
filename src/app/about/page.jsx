"use client";

import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import FsLightbox from "fslightbox-react";
import Footer from "@/app/Footer";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode, Pagination } from "swiper/modules";

// Splide dynamic import (avoids SSR issues)
const Splide = dynamic(
  () => import("@splidejs/react-splide").then((m) => m.Splide),
  { ssr: false }
);
const SplideSlide = dynamic(
  () => import("@splidejs/react-splide").then((m) => m.SplideSlide),
  { ssr: false }
);

// CSS imports
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "@splidejs/react-splide/css";
import "@/../public/assets/font/flaticon_jio_-_influencer.css";
import "@/../public/assets/css/style.css";

export default function AboutPage() {
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    sources: [],
  });

  const openLightbox = (videoUrl) => {
    setLightboxController({
      toggler: !lightboxController.toggler,
      sources: [videoUrl],
    });
  };
  const partners = [
    { src: "/assets/img/partner-1.png", alt: "Payoneer" },
    { src: "/assets/img/partner-2.png", alt: "Affirm" },
    { src: "/assets/img/partner-3.png", alt: "Verifone" },
    { src: "/assets/img/paypal-img.png", alt: "SEPA" },
  ];
  const allPartners = [...partners, ...partners];

  const socialMedia = [
    {
      name: "Facebook",
      icon: "/assets/img/social-icon-1.png",
      followers: "20.5K followers",
      button: "Follow Me",
    },
    {
      name: "Instagram",
      icon: "/assets/img/social-icon-2.png",
      followers: "30.9K followers",
      button: "Follow Me",
    },
    {
      name: "Tiktok",
      icon: "/assets/img/social-icon-3.png",
      followers: "2.5M followers",
      button: "Follow Me",
    },
    {
      name: "YouTube",
      icon: "/assets/img/social-icon-4.png",
      followers: "1.69M Subscribers",
      button: "Subscribe",
    },
  ];

  const videos = [
    {
      id: 1,
      thumb: "/assets/img/jo-video-1.jpg",
      title: "Smiley woman pop party studio",
      price: "$5.00",
      views: "16M views",
      time: "49 minutes ago",
      link: "/video-details",
      youtube: "https://youtu.be/vc3WCrgYpF0",
    },
    {
      id: 2,
      thumb: "/assets/img/jo-video-2.jpg",
      title: "Modern fashion dance shoot",
      price: "$10.00",
      views: "8M views",
      time: "1 hour ago",
      link: "/video-details",
      youtube: "https://youtu.be/vc3WCrgYpF0",
    },
    {
      id: 3,
      thumb: "/assets/img/jo-video-3.jpg",
      title: "Creative artist behind scenes",
      price: "$7.00",
      views: "5M views",
      time: "2 hours ago",
      link: "/video-details",
      youtube: "https://youtu.be/vc3WCrgYpF0",
    },
    {
      id: 4,
      thumb: "/assets/img/jo-video-3.jpg",
      title: "Creative artist behind scenes",
      price: "$7.00",
      views: "5M views",
      time: "2 hours ago",
      link: "/video-details",
      youtube: "https://youtu.be/vc3WCrgYpF0",
    },
    {
      id: 5,
      thumb: "/assets/img/jo-video-3.jpg",
      title: "Creative artist behind scenes",
      price: "$7.00",
      views: "5M views",
      time: "2 hours ago",
      link: "/video-details",
      youtube: "https://youtu.be/vc3WCrgYpF0",
    },
    // add more here
  ];

  const renderVideoCard = (video) => (
    <div className="jo-video-card">
      <Image
        src={video.thumb}
        alt={video.title}
        width={300}
        height={250}
        className="jo-video-card__img"
      />
      <div className="jo-video-card__txt">
        <div className="flex justify-between">
          <button
            type="button"
            onClick={() => window.open(video.youtube, "_blank")}
            className="jo-video-card__btn"
          >
            <i className="flaticon-play"></i>
          </button>
          <span className="jo-video-card__premium-tag">
            <i className="flaticon-premium-quality"></i>
          </span>
        </div>
        <div className="bottom">
          <span className="price">{video.price}</span>
          <h5>
            <Link href={video.link}>{video.title}</Link>
          </h5>
          <div className="tt-video__infos jo-video-card__infos">
            <span>{video.views}</span>
            <span>{video.time}</span>
          </div>
        </div>
      </div>
    </div>
  );
  return (
    <>
      <main>
        {/* ✅ Hero Section */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">About Me</h1>
            <ul className="jo-breadcrumb-nav">
              <li>
                <Link href="/home">About</Link>
              </li>
              <li>
                <span>/</span>
              </li>
              <li className="current-page">About Me</li>
            </ul>

            <div className="jo-circle-box">
              <span className="circle-1">
                <Image
                  src="/assets/img/social-icon-1.png"
                  alt="icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-2">
                <Image
                  src="/assets/img/social-icon-2.png"
                  alt="icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-3">
                <Image
                  src="/assets/img/social-icon-3.png"
                  alt="icon"
                  width={50}
                  height={50}
                />
              </span>
              <span className="circle-4">
                <Image
                  src="/assets/img/social-icon-4.png"
                  alt="icon"
                  width={50}
                  height={50}
                />
              </span>
            </div>
          </div>
        </section>

        {/* below herp */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-10 items-center bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* Left Profile Card with Background */}
              <div className="relative flex flex-col items-center justify-center p-8 bg-[url('/assets/img/inner-about-left-bg.png')] bg-cover bg-center text-white">
                {/* Profile Wrapper */}
                <div className="relative">
                  {/* Followers Badge (moved outside circle) */}
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-500 text-white text-sm px-4 py-1 rounded-full font-medium shadow-md z-10">
                    85.5M Followers
                  </span>

                  {/* Profile Image */}
                  <div className="relative w-[272px] h-[272px] rounded-full overflow-hidden shadow-lg mt-6">
                    <Image
                      src="/assets/img/inner-about-img.png"
                      alt="About Image"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Name */}
                <h2 className="mt-4 text-xl font-bold">Silvia Pinho</h2>

                {/* Button */}
                <Link
                  href="/contact"
                  className="mt-3 inline-block px-6 py-2 bg-gradient-to-r from-orange-400 to-pink-600 text-white font-medium rounded-full hover:opacity-90 transition"
                >
                  Get in Touch
                </Link>

                {/* Subtitle */}
                <p className="mt-2 text-gray-200 text-sm">
                  typically responds within 24 hours
                </p>
              </div>

              {/* Right Content */}
              <div className="p-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                  I'm a Social Media influencer &amp; digital content creator
                </h2>
                <p className="text-gray-600 mb-6">
                  consectetur adipiscing elit. Donec non mattis nulla, in
                  ultrices diam. Curabitur nec pharetra nunc. Nunc nec
                  pellentesque nisl. Ut non mauris bibendum nunc pharetra
                  laoreet sed eget mauris. Donec eget fermentum libero, ac
                  aliquet lectus.
                </p>

                {/* List */}
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <Image
                      src="/assets/img/checkmark-badge.svg" // put your image inside public/assets/img/
                      alt="Flower"
                      width={20}
                      height={20}
                      className="inline-block align-middle"
                    />
                    <span className="text-gray-700">
                      Non mattis nulla, in ultrices diam
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                     <Image
                      src="/assets/img/checkmark-badge.svg" // put your image inside public/assets/img/
                      alt="Flower"
                      width={20}
                      height={20}
                      className="inline-block align-middle"
                    />
                    <span className="text-gray-700">
                      Web design done Delightful Visualization
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                   <Image
                      src="/assets/img/checkmark-badge.svg" // put your image inside public/assets/img/
                      alt="Flower"
                      width={20}
                      height={20}
                      className="inline-block align-middle"
                    />
                    <span className="text-gray-700">
                      Alienum phaedrum torquatos nec eu, vis detraxit periculis
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                     <Image
                      src="/assets/img/checkmark-badge.svg" // put your image inside public/assets/img/
                      alt="Flower"
                      width={20}
                      height={20}
                      className="inline-block align-middle"
                    />
                    <span className="text-gray-700 font-semibold">
                      Software Makes Your Profit Double if You Scale Properly.
                    </span>
                  </li>
                </ul>

                {/* Signature */}
                <div>
                  <Image
                    src="/assets/img/signature.jpg"
                    alt="Signature"
                    width={150}
                    height={60}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Videos Section */}
        <section className="jo-videos jo-inner-videos">
          <div className="jo-videos__heading">
            <h2 className="jo-section-title">My Latest Premium Videos</h2>
            <a href="videos-1.html" className="jo-btn jo-videos__btn">
              <i className="flaticon-premium-quality"></i> View All Videos
            </a>
          </div>
          <div className="w-full">
            {/* 🔹 First Row */}
            <Swiper
              modules={[Autoplay, FreeMode]}
              spaceBetween={30}
              slidesPerView={3}
              freeMode={true}
              loop={true}
              speed={6000} // continuous smooth scroll
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true, // stop on hover
              }}
              //freeModeMomentum={false}
              grabCursor={true}
              className="jo-videos-slider mb-10"
            >
              {videos.map((video) => (
                <SwiperSlide key={`row1-${video.id}`}>
                  <div className="jo-video-card">{renderVideoCard(video)}</div>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* 🔹 Second Row */}
            <Swiper
              modules={[Autoplay, FreeMode]}
              spaceBetween={30}
              slidesPerView={3}
              loop={true}
              speed={6000}
              autoplay={{
                delay: 0,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
                reverseDirection: true, // 👈 second row scrolls in opposite direction
              }}
              freeMode={true}
              //freeModeMomentum={false}
              grabCursor={true}
              className="jo-videos-slider"
            >
              {videos.map((video) => (
                <SwiperSlide key={`row2-${video.id}`}>
                  <div className="jo-video-card">{renderVideoCard(video)}</div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* FsLightbox */}
        <FsLightbox
          toggler={lightboxController.toggler}
          sources={lightboxController.sources}
        />

        {/* CONTACT */}
        <section className="w-full relative">
          {/* Background Image */}
          <div className="absolute inset-0 -z-10">
            <Image
              src="/assets/img/contact-bg.jpg"
              alt="Background"
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="container mx-auto flex flex-col lg:flex-row items-start justify-between gap-10 px-6 pt-16">
            {/* Left Form */}
            <div
              className="bg-white rounded-xl shadow-lg p-8 lg:w-1/2 relative z-10"
              style={{ marginBottom: "-7%" }}
            >
              <div className="mb-6 text-center lg:text-left">
                <Image
                  src="/assets/img/contact-form-icon.svg"
                  alt="Hello sticker"
                  width={70}
                  height={70}
                  className="object-contain"
                />
                <h2 className="text-2xl font-bold">
                  Let’s Work Together on your next Project
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  consectetur adipiscing elit. Donec non mattis nulla, in
                  ultrices diam. Curabitur nec pharetra nunc. Nunc nec
                  pellentesque nisi. Ut non mauris bibendum.
                </p>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Write Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Write Message..."
                    className="w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-2 rounded-md hover:opacity-90"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Right Image */}
            <div className="lg:w-1/2 flex justify-end relative -mt-32 lg:-mt-0 mb-0">
              <Image
                src="/assets/img/contact-img.png"
                alt="Contact illustration"
                width={500}
                height={480}
                className="rounded-lg object-cover block mb-0"
              />
            </div>
          </div>
        </section>

        {/* Trusted Partners Section with Auto-Scrolling */}
        <div className="bg-pink-50 py-8 relative w-full">
          <div className="ml-auto w-1/2">
            <h3 className="font-bold mb-6 text-left ml-75">Trusted Partners</h3>

            <Swiper
              modules={[Autoplay, Pagination]}
              slidesPerView={4}
              spaceBetween={50}
              loop={true}
              autoplay={{
                delay: 4000,
                disableOnInteraction: false,
              }}
              speed={2000}
              pagination={{ clickable: true }}
            >
              {allPartners.map((partner, index) => (
                <SwiperSlide
                  key={index}
                  style={{ width: 120 }}
                  className="flex justify-center"
                >
                  <Image
                    src={partner.src}
                    alt={partner.alt}
                    width={100}
                    height={40}
                    className="object-contain"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>

        {/* Subscribe Section */}
        <div className="flex justify-center gap-10 py-12">
          {socialMedia.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-6 bg-white rounded-xl px-10 py-8 shadow-[0_2px_32px_0_rgba(255,55,100,0.08)] relative"
            >
              <Image src={item.icon} alt={item.name} width={40} height={40} />
              <div className="flex flex-col">
                <span className="font-medium text-lg">{item.name}</span>
                <span className="text-xs text-gray-500">{item.followers}</span>
              </div>
              <button className="ml-8 px-4 py-2 rounded-md text-white text-sm font-medium bg-gradient-to-r from-pink-600 to-pink-400 hover:opacity-80 transition">
                {item.button}
              </button>
            </div>
          ))}
        </div>
        <Footer />
      </main>
    </>
  );
}
