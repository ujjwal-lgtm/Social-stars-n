"use client";
import Image from "next/image";
import Link from "next/link";
import Footer from '@/app/Footer'
import { Play } from "lucide-react";
import { useState } from "react";

export default function VideosPage() {
// premimum
 const [isPremium, setIsPremium] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  // sample video data
  const videos = [
    { id: 1, title: "Smiley woman pop party studio", category: "lifestyle", premium: false, img: "/assets/img/jo-video-1.jpg" },
    { id: 2, title: "Fashion runway backstage", category: "fashion", premium: true, img: "/assets/img/jo-video-2.jpg" },
    { id: 3, title: "Makeup beauty tutorial", category: "beauty", premium: false, img: "/assets/img/jo-video-3.jpg" },
    { id: 4, title: "Yoga fitness morning routine", category: "fitness-health", premium: true, img: "/assets/img/jo-video-4.jpg" },
    { id: 5, title: "Delicious recipe cooking", category: "recipe-videos", premium: false, img: "/assets/img/jo-video-5.jpg" },
    { id: 6, title: "Beautiful travel vlog", category: "travel", premium: true, img: "/assets/img/jo-video-6.jpg" },
  ];
 const filteredVideos = videos.filter((video) => {
    const matchesTab = activeTab === "all" || video.category === activeTab;
    const matchesPremium = isPremium ? video.premium : !video.premium;
    return matchesTab && matchesPremium;
  });

    const tabs = [
    { key: "all", label: "All Videos" },
    { key: "lifestyle", label: "Lifestyle" },
    { key: "fashion", label: "Fashion" },
    { key: "beauty", label: "Beauty" },
    { key: "fitness-health", label: "Fitness & Health" },
    { key: "recipe-videos", label: "Recipe Videos" },
    { key: "travel", label: "Travel" },
  ];
    // pagination
    const totalPages = 5; // total pages
  const [currentPage, setCurrentPage] = useState(1);

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage((prev) => prev + 1);
    }
  };
  return (
    <main>
      {/* BREADCRUMB SECTION START */}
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
      {/* BREADCRUMB SECTION END */}

      {/* VIDEOS SECTION START */}
      <div className="jo-inner-main-content">
        <div className="jo-container">
          {/* switch toggler */}
          <div className="jo-videos-filter-toggle">
            <label className="jo-videos-toggle-switch">
              <input type="checkbox" hidden />
              <span className="toggle-label free">
                <i className="flaticon-play"></i> Free Videos
              </span>
              <span className="slider"></span>
              <span className="toggle-label premium">
                <i className="flaticon-premium-quality"></i> Premium Videos
              </span>
            </label>
          </div>
  <div className="jo-inner-videos-filter-nav d-flex justify-content-center flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          data-tab={tab.key}
          className={`tab-nav ${activeTab === tab.key ? "active" : ""}`}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>

          {/* video cards container (you’ll send parts, we’ll continue filling here) */}
          <div className="jo-videos-tab-container">
            {/* Example Single Video Card */}
            <div className="jo-tab active" id="all">
              <div className="jo-inner-videos-row row row-cols-2 row-cols-xs-1">
                <div className="col-12">
                  <div className="jo-video-card jo-inner-video-card jo-inner-video-card--big">
                    <Image
                      src="/assets/img/video-big-1.png"
                      alt="Video Thumbnail"
                      className="jo-video-card__img"
                      width={1000}
                      height={600}
                    />
                    <div className="jo-video-card__txt">
                      <div className="bottom">
                        <a
                          href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg"
                          data-fslightbox="videos"
                          className="jo-video-card__btn"
                        >
                          <i className="flaticon-play"></i>
                        </a>
                        <h5 className="mb-0">
                          <Link
                            href="/video-details"
                            className="jo-video-card__title"
                          >
                            Smiley woman pop party studio medium shot
                          </Link>
                        </h5>
                        <div className="tt-video__infos jo-video-card__infos">
                          <span>@facebook</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* More col items continue… (will be handled when you send part 2 and 3) */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* VIDEOS SECTION END */}
<div className="col-xl-9 col-md-10 mx-auto">
 <div className="row justify-content-center g-2">
  {["1", "2", "3", "4", "5", "6"].map((n) => (
    <div className="col-md-6 d-flex justify-content-center mb-4" key={n}>
      <div
        className="jo-inner-video-card jo-inner-video-card-2 jo-video-shop-item"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="position-relative">
          {/* Thumbnail Image (reduced height) */}
          <Image
            src={`/assets/img/jo-video-${n}.jpg`}
            alt={`Video ${n}`}
            width={500}
            height={200} // reduced height
            className="jo-video-card__img w-100"
          />

          {/* Overlay Content */}
          <div
            className="video-overlay-text text-white p-3 d-flex flex-column align-items-start justify-content-end "
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "100%",
              background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
            }}
          >
            {/* Play Button (above texts) */}
         <Link
  href="https://youtu.be/vc3WCrgYpF0"
  data-fslightbox="shop-videos"
  className="d-inline-flex align-items-center justify-content-center mb-2  play-btn"
  style={{
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    border: "2px solid #fff",
    color: "#fff",
    
  }}
>
  <Play size={24} />
</Link>


            {/* Title + Username */}
            <div>
           <h6 className="mb-1 video-title">
  Smiley woman pop party studio medium shot
</h6>

              <p className="mb-0 small ">@facebook</p>
            </div>
          </div>

         
         
        </div>
      </div>
    </div>
  ))}
</div>



  {/* Pagination */}
   <div className="tt-channel-content-pagination d-flex justify-content-center align-items-center gap-2 mt-5">
      {/* Prev Button */}
      <button onClick={handlePrev} disabled={currentPage === 1}>
        &lt;
      </button>

      {/* Page Numbers */}
      <div className="pages d-flex gap-2">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <Link
            href="#"
            key={page}
            className={page === currentPage ? "active" : ""}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </Link>
        ))}
      </div>

      {/* Next Button */}
      <button onClick={handleNext} disabled={currentPage === totalPages}>
        &gt;
      </button>
    </div>
</div>

<Footer />

      
    </main>
  );
}
