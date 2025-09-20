"use client";
import Footer from './Footer'
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay, FreeMode } from "swiper/modules"; // 👈 add FreeMode here
import { useState } from 'react';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/free-mode"; // 👈 also add free-mode styles
const reels = [
  {
    id: 1,
    poster: "/assets/img/reel-thumb-1.jpg",
    video: "https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4",
    platformLogo: "/assets/img/social-icon-1.png",
    platform: "Facebook Reel",
    title: "Can Robot Solve This ...?",
    views: "16M views",
  },
  {
    id: 2,
    poster: "/assets/img/reel-thumb-2.jpg",
    video: "https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4",
    platformLogo: "/assets/img/social-icon-1.png",
    platform: "Facebook Reel",
    title: "Can Robot Solve This ...?",
    views: "16M views",
  },
  {
    id: 3,
    poster: "/assets/img/reel-thumb-3.jpg",
    video: "https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4",
    platformLogo: "/assets/img/social-icon-1.png",
    platform: "Facebook Reel",
    title: "Can Robot Solve This ...?",
    views: "16M views",
  },
  {
    id: 4,
    poster: "/assets/img/reel-thumb-4.jpg",
    video: "https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4",
    platformLogo: "/assets/img/social-icon-1.png",
    platform: "Facebook Reel",
    title: "Can Robot Solve This ...?",
    views: "16M views",
  },
  {
    id: 5,
    poster: "/assets/img/reel-thumb-5.jpg",
    video: "https://videos.pexels.com/video-files/3402899/3402899-sd_506_960_25fps.mp4",
    platformLogo: "/assets/img/social-icon-1.png",
    platform: "Facebook Reel",
    title: "Can Robot Solve This ...?",
    views: "16M views",
  },
];

const services = [
  {
    id: "service-1",
    nav: "Brand Collaborations",
    title: "Strategy Development",
    descr: "consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.",
    img: "/assets/img/service.jpg",
    list: [
      "Unlimited influencer search",
      "Unlimited direct messages with freelancer.",
      "Unlimited requests for with celebrities.",
      "Unlimited project tracking",
      "Unlimited Campaign monitoring.",
      "Goal Setting Begin by clearly defining",
    ],
  },
  {
    id: "service-2",
    nav: "Empowering Creators",
    title: "Strategy Development",
    descr: "consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.",
    img: "/assets/img/service.jpg",
    list: [
      "Unlimited influencer search",
      "Unlimited direct messages with freelancer.",
      "Unlimited requests for with celebrities.",
      "Unlimited project tracking",
      "Unlimited Campaign monitoring.",
      "Goal Setting Begin by clearly defining",
    ],
  },
  {
    id: "service-3",
    nav: "Content Planner",
    title: "Strategy Development",
    descr: "consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.",
    img: "/assets/img/service.jpg",
    list: [
      "Unlimited influencer search",
      "Unlimited direct messages with freelancer.",
      "Unlimited requests for with celebrities.",
      "Unlimited project tracking",
      "Unlimited Campaign monitoring.",
      "Goal Setting Begin by clearly defining",
    ],
  },
  {
    id: "service-4",
    nav: "Relevant Content",
    title: "Strategy Development",
    descr: "consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.",
    img: "/assets/img/service.jpg",
    list: [
      "Unlimited influencer search",
      "Unlimited direct messages with freelancer.",
      "Unlimited requests for with celebrities.",
      "Unlimited project tracking",
      "Unlimited Campaign monitoring.",
      "Goal Setting Begin by clearly defining",
    ],
  },
  {
    id: "service-5",
    nav: "Social Media Management",
    title: "Strategy Development",
    descr: "consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.",
    img: "/assets/img/service.jpg",
    list: [
      "Unlimited influencer search",
      "Unlimited direct messages with freelancer.",
      "Unlimited requests for with celebrities.",
      "Unlimited project tracking",
      "Unlimited Campaign monitoring.",
      "Goal Setting Begin by clearly defining",
    ],
  },
];

const videos1 = [
  {
    id: 1,
    img: "/assets/img/jo-video-1.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "$5.00",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: true,
  },
  {
    id: 2,
    img: "/assets/img/jo-video-2.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "$5.00",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: true,
  },
  {
    id: 3,
    img: "/assets/img/jo-video-3.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "$5.00",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: true,
  },
];

const videos2 = [
  {
    id: 4,
    img: "/assets/img/jo-video-4.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "Free",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: false,
  },
  {
    id: 5,
    img: "/assets/img/jo-video-5.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "$5.00",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: true,
  },
  {
    id: 6,
    img: "/assets/img/jo-video-6.jpg",
    title: "Smiley woman pop party studio medium shot",
    views: "16M views",
    time: "49 minutes ago",
    price: "$5.00",
    link: "https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg",
    premium: true,
  },
];

const partners = [
  { src: "/assets/img/partner-1.png", alt: "Payoneer" },
  { src: "/assets/img/partner-2.png", alt: "Affirm" },
  { src: "/assets/img/partner-3.png", alt: "Verifone" },
  { src: "/assets/img/partner-4.png", alt: "SEPA" },
];

const allPartners = [...partners, ...partners];

const articles = [
  {
    id: 1,
    img: "/assets/img/jo-article-1.jpg",
    date: { number: "10", txt: "June" },
    author: "By Admin",
    category: "Music",
    title: "Many of those Products Offer the Potential",
    link: "/blog-details",
  },
  {
    id: 2,
    img: "/assets/img/jo-article-2.jpg",
    date: { number: "10", txt: "June" },
    author: "By Admin",
    category: "Music",
    title: "Many of those Products Offer the Potential",
    link: "/blog-details",
  },
  {
    id: 3,
    img: "/assets/img/jo-article-3.jpg",
    date: { number: "10", txt: "June" },
    author: "By Admin",
    category: "Music",
    title: "Many of those Products Offer the Potential",
    link: "/blog-details",
  },
];

const VideoCard = ({ video }) => (
  <div className="jo-video-card">
    <Image
      src={video.img}
      alt="Video Thumbnail"
      width={300}
      height={200}
      className="jo-video-card__img"
    />
    <div className="jo-video-card__txt">
      <div className="d-flex justify-content-between">
        <a
          href={video.link}
          data-fslightbox="videos"
          className="jo-video-card__btn"
        >
          <i className="flaticon-play"></i>
        </a>
        {video.premium && (
          <span className="jo-video-card__premium-tag">
            <i className="flaticon-premium-quality"></i>
          </span>
        )}
      </div>
      <div className="bottom">
        <span className="price">{video.price}</span>
        <h5>
          <a href="video-details.html" className="jo-video-card__title">
            {video.title}
          </a>
        </h5>
        <div className="tt-video__infos jo-video-card__infos">
          <span>{video.views}</span>
          <span>{video.time}</span>
        </div>
      </div>
    </div>
  </div>
);

export default function Home() {
  const [activeTab, setActiveTab] = useState(services[0].id);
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
    <main>
      {/* BANNER SECTION START */}
      <section className="jo-banner">
        <div className="jo-banner-container">
          <div className="row gx-0 gy-4 align-items-center">
            <div className="col-lg-7">
              <div className="jo-banner__txt">
                <div className="jo-banner__notifi">
                  <Image src="/assets/img/user-dp-2.png" alt="img" width={40} height={40} />
                  <span>Bryan has liked</span>
                  <span className="icon">
                    <Image src="/assets/img/love.svg" alt="icon" width={20} height={20} />
                  </span>
                </div>
                <h1 className="jo-banner__title">
                  <span>I&apos;m <span className="styled">Linda</span> Susan</span>
                  <span>Beauty &amp; Lifestyle Influencer</span>
                </h1>
                <div className="jo-banner__btns">
                  <Link href="#" className="jo-btn">About Me</Link>
                  <Link href="#" className="jo-btn">Contact Me</Link>
                </div>

                {/* vector */}
                <Image 
                  src="/assets/img/jo-banner-vector-1.svg" 
                  alt="vector" 
                  className="vector"
                  width={140}
                  height={140}
                />
              </div>
            </div>

            <div className="col-lg-5">
              <div className="jo-banner__img jo-contact__img">
                <Image 
                  src="/assets/img/banner-2-img.png" 
                  alt="Image"
                  width={650}
                  height={794}
                />

                <div className="jo-banner__followers">
                  <span className="number">74K</span>
                  <span className="txt">Followers</span>
                </div>
                <div className="jo-banner__notifi">
                  <Image src="/assets/img/user-dp-2.png" alt="img" width={40} height={40} />
                  <span>Bryan has liked</span>
                  <span className="icon">
                    <Image src="/assets/img/love.svg" alt="icon" width={20} height={20} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Image 
          src="/assets/img/jo-banner-vector-2.svg" 
          alt="vector" 
          className="vector"
          width={200}
          height={200}
        />
      </section>
      {/* BANNER SECTION END */}

      {/* SOCIAL LINKS SECTION START */}
      <section className="jo-social-links">
        <div className="jo-container">
          <div className="row g-sm-4 g-3">
            {/* single social */}
            <div className="col-md-3 col-6 col-xxs-12">
              <div className="jo-social-link">
                <div className="icon">
                  <Image src="/assets/img/social-icon-1.png" alt="Social Media Icon" width={40} height={40} />
                </div>
                <div className="txt">
                  <h5>Facebook</h5>
                  <span>20.5K followers</span>
                </div>
                <Link href="#" className="jo-btn">Follow Me</Link>
              </div>
            </div>

            {/* single social */}
            <div className="col-md-3 col-6 col-xxs-12">
              <div className="jo-social-link">
                <div className="icon">
                  <Image src="/assets/img/social-icon-2.png" alt="Social Media Icon" width={40} height={40} />
                </div>
                <div className="txt">
                  <h5>Instagram</h5>
                  <span>30.9K followers</span>
                </div>
                <Link href="#" className="jo-btn">Follow Me</Link>
              </div>
            </div>

            {/* single social */}
            <div className="col-md-3 col-6 col-xxs-12">
              <div className="jo-social-link">
                <div className="icon">
                  <Image src="/assets/img/social-icon-3.png" alt="Social Media Icon" width={40} height={40} />
                </div>
                <div className="txt">
                  <h5>Tiktok</h5>
                  <span>2.5M followers</span>
                </div>
                <Link href="#" className="jo-btn">Follow Me</Link>
              </div>
            </div>

            {/* single social */}
            <div className="col-md-3 col-6 col-xxs-12">
              <div className="jo-social-link">
                <div className="icon">
                  <Image src="/assets/img/social-icon-4.png" alt="Social Media Icon" width={40} height={40} />
                </div>
                <div className="txt">
                  <h5>YouTube</h5>
                  <span>1.69M Subscribers</span>
                </div>
                <Link href="#" className="jo-btn">Subscribe</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SOCIAL LINKS SECTION END */}

      {/* REELS SECTION START */}
      <section className="jo-reels">
        <div className="jo-container">
          <div className="jo-reels-heading">
            <button className="jo-slider-nav-btn jo-reels-slider-prev">
              <i className="flaticon-left-arrow"></i>
            </button>
            <h2 className="jo-section-title">Latest Video Reels</h2>
            <button className="jo-slider-nav-btn jo-reels-slider-next">
              <i className="flaticon-right-arrow"></i>
            </button>
          </div>
        </div>
        <div className="jo-reels-container">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={4}
            loop={true}
            navigation={{
              prevEl: ".jo-reels-slider-prev",
              nextEl: ".jo-reels-slider-next",
            }}
            className="jo-reels-slider swiper"
          >
            {reels.map((reel) => (
              <SwiperSlide key={reel.id} className="swiper-slide">
                <div className="jo-reel">
                  <div className="jo-reel-video position-relative">
                    <video controls poster={reel.poster} src={reel.video}></video>
                    <Link href="#" className="link">
                      <Image src={reel.platformLogo} alt="platform logo" width={20} height={20} />
                      {reel.platform}
                    </Link>
                  </div>
                  <div className="jo-reel-txt">
                    <h5 className="jo-reel-title">
                      <Link href="#">{reel.title}</Link>
                    </h5>
                    <div className="jo-reel-info">
                      <span><i className="flaticon-bell"></i></span>
                      <span>{reel.views}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      {/* REELS SECTION END */}

      {/* SERVICES SECTION START */}
      <section className="jo-services">
        <div className="jo-container">
          <div className="jo-services-wrapper">
            <div className="heading">
              <h2 className="jo-section-title mb-0">What Will I Give You?</h2>
              <Link href="#" className="jo-btn">View All Services</Link>
            </div>

            <div className="jo-services-tabs-wrapper">
              <div className="jo-services-tab-navs">
                {services.map((service) => (
                  <button
                    key={service.id}
                    className={`tab-nav ${activeTab === service.id ? "active" : ""}`}
                    onClick={() => setActiveTab(service.id)}
                  >
                    {service.nav}
                  </button>
                ))}
              </div>

              <div className="tabs-container">
                {services.map((service) => (
                  <div
                    key={service.id}
                    className={`tt-tab ${activeTab === service.id ? "active" : ""}`}
                    id={service.id}
                  >
                    <div className="tt-service-tab">
                      {/* img */}
                      <div className="img">
                        <Image
                          src={service.img}
                          alt="service image"
                          width={500}
                          height={400}
                        />
                      </div>

                      {/* txt */}
                      <div className="txt">
                        <h5 className="title">{service.title}</h5>
                        <p className="descr">{service.descr}</p>
                        <ul className="list">
                          {service.list.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* SERVICES SECTION END */}

      {/* intro & live */}
      <div className="jo-intro-lives-wrapper">
        {/* INTRO SECTION START */}
        <section className="jo-intro">
          <div className="jo-container">
            <div className="row align-items-center">
              {/* txt */}
              <div className="col-xl-6 col-lg-7 col-8">
                <div className="jo-intro__txt">
                  <h2 className="jo-section-title">I&apos;m a Social Media influencer &amp; digital content creator</h2>
                  <p className="jo-intro__descr">consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.</p>

                  <ul className="jo-intro__list">
                    <li><i className="flaticon-check"></i> Non mattis nulla, in ultrices diam</li>
                    <li><i className="flaticon-check"></i> Web design done Delightful Visualization</li>
                    <li><i className="flaticon-check"></i> Alienum phaedrum torquatos nec eu, vis detraxit periculis</li>
                    <li><i className="flaticon-check"></i> Software Makes Your Profit Double if You Scale Properly.</li>
                  </ul>

                  <Link href="/contact" className="jo-btn">Contact Me</Link>
                </div>
              </div>

              {/* img */}
              <div className="col-xl-6 col-lg-5 col-4">
                <div className="jo-intro__img">
                  <Link 
                    href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg" 
                    data-fslightbox 
                    className="play-btn"
                  >
                    <i className="flaticon-play"></i>
                  </Link>
                  <Image 
                    src="/assets/img/intro-img.jpg" 
                    alt="intro image"
                    width={905}
                    height={658}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* vector */}
          <Image 
            src="/assets/img/intro-vector.svg" 
            alt="vector" 
            className="jo-intro__vector"
            width={900}
            height={600}
          />
        </section>
        {/* INTRO SECTION END */}

        {/* UPCOMING LIVES SECTION START */}
        <section className="jo-upcoming-lives">
          <div className="jo-container">
            {/* heading */}
            <div className="jo-upcoming-lives__heading">
              <h2 className="jo-section-title">My Upcoming Lives</h2>
            </div>

            <div>
              {/* live card */}
              <div className="jo-upcoming-live">
                <div className="jo-upcoming-live__img">
                  <Image 
                    src="/assets/img/umcoming-live-1.jpg" 
                    alt="live image"
                    width={500}
                    height={400}
                  />
                </div>
                <div className="jo-upcoming-live__txt">
                  <Link href="#" className="platform-tag">
                    <Image src="/assets/img/social-icon-1.png" alt="platform logo" width={20} height={20} />
                    Facebook Live
                  </Link>
                  <h5 className="title">Smiley woman pop party studio medium shot</h5>
                  <span className="date">25 Jun, 2024</span>
                  <p className="descr">consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.</p>
                  <Link href="/checkout" className="jo-btn">Book Now</Link>
                </div>
              </div>

              {/* live card */}
              <div className="jo-upcoming-live">
                <div className="jo-upcoming-live__img">
                  <Image 
                    src="/assets/img/umcoming-live-2.jpg" 
                    alt="live image"
                    width={500}
                    height={400}
                  />
                </div>
                <div className="jo-upcoming-live__txt">
                  <Link href="#" className="platform-tag">
                    <Image src="/assets/img/social-icon-4.png" alt="platform logo" width={20} height={20} />
                    Youtube Live
                  </Link>
                  <h5 className="title">Smiley woman pop party studio medium shot</h5>
                  <span className="date">25 Jun, 2024</span>
                  <p className="descr">consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum nunc pharetra laoreet sed eget mauris. Donec eget fermentum libero, ac aliquet lectus.</p>
                  <Link href="/checkout" className="jo-btn">Book Now</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* UPCOMING LIVES SECTION END */}
      </div>

      {/* VIDEOS SECTION START */}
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
      {/* VIDEOS SECTION END */}

      {/* CONTACT SECTION START */}
      <section className="jo-contact">
        <div className="top">
          <div className="jo-container">
            <div className="row align-items-end">
              {/* contact form */}
              <div className="col-lg-6">
                <div className="jo-contact-form-wrapper">
                  <Image 
                    src="/assets/img/contact-form-icon.svg" 
                    alt="icon" 
                    className="icon"
                    width={70}
                    height={70}
                  />
                  <h2 className="jo-section-title">Let&apos;s Work Together on your next Project</h2>
                  <p>consectetur adipiscing elit. Donec non mattis nulla, in ultrices diam. Curabitur nec pharetra nunc. Nunc nec pellentesque nisl. Ut non mauris bibendum</p>
                  <form action="#" className="jo-contact-form">
                    <div>
                      <label htmlFor="jo-contact-name">Your Name</label>
                      <input type="text" name="name" id="jo-contact-name" placeholder="Your Name" />
                    </div>

                    <div>
                      <label htmlFor="jo-contact-email">Your Email Address</label>
                      <input type="email" name="email" id="jo-contact-email" placeholder="Your Email" />
                    </div>

                    <div>
                      <label htmlFor="jo-contact-message">Write Message</label>
                      <textarea name="message" id="jo-contact-message" placeholder="Write Message..."></textarea>
                    </div>

                    <button type="submit" className="jo-btn">Send Message</button>
                  </form>
                </div>
              </div>

              {/* img */}
              <div className="col-lg-6 d-lg-block d-none">
                <div className="jo-contact__img">
                  <Image 
                    src="/assets/img/contact-img.png" 
                    alt="Image"
                    width={500}
                    height={480}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bottom">
          <div className="jo-container overflow-hidden">
            <div className="row gx-5">
              <div className="col-lg-6 blank-space d-none d-lg-block"></div>

              <div className="col-lg-6">
                <h5 className="jo-partners-title">Trusted Partners</h5>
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
                  className="jo-partners-slider swiper"
                >
                  {allPartners.map((partner, index) => (
                    <SwiperSlide key={index} className="swiper-slide">
                      <Image
                        src={partner.src}
                        alt={partner.alt}
                        width={100}
                        height={40}
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* CONTACT SECTION END */}

      {/* ARTICLES SECTION START */}
      <section className="jo-articles">
        <div className="jo-container">
          <div className="text-center">
            <h2 className="jo-section-title">Latest Articles &amp; News</h2>
          </div>

          <div className="row g-sm-4 g-3">
            {articles.map((article) => (
              <div key={article.id} className="col-lg-4 col-6 col-xxs-12">
                <div className="jo-article">
                  <div className="jo-article__img">
                    <Image 
                      src={article.img} 
                      alt="Article Image"
                      width={402}
                      height={265}
                    />

                    <div className="date">
                      <span className="number">{article.date.number}</span>
                      <span className="txt">{article.date.txt}</span>
                    </div>
                  </div>

                  <div className="jo-article__txt">
                    <div className="jo-article__infos flex gap-x-[30px] mb-[16px]">
                      {/* single info */}
                      <div className="jo-article__info">
                        <span className="icon"><i className="flaticon-user"></i></span>
                        <span className="text font-normal text-[14px] text-etGray">{article.author}</span>
                      </div>

                      {/* single info */}
                      <div className="jo-article__info">
                        <span className="icon"><i className="flaticon-price-tag"></i></span>
                        <span className="text font-normal text-[14px] text-etGray">{article.category}</span>
                      </div>
                    </div>

                    <h4 className="jo-article__title">
                      <Link href={article.link}>{article.title}</Link>
                    </h4>

                    <Link href={article.link} className="jo-article__btn">
                      Read More <span className="icon"><i className="flaticon-arrow-right-1"></i></span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ARTICLES SECTION END */}

      <Footer />
    </main>
  );
}