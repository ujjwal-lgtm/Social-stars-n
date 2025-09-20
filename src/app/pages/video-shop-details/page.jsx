"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

// ✅ Import CSS (all vendor + custom CSS inside /public/assets)
import "@/app/globals.css";
import "/public/assets/vendor/bootstrap/bootstrap.min.css";
import "/public/assets/vendor/swiper/swiper-bundle.min.css";
import "/public/assets/vendor/splide/splide.min.css";
import "/public/assets/vendor/plyr/plyr.css";
import "/public/assets/vendor/slim-select/slimselect.css";
import "/public/assets/vendor/no-ui-slider/nouislider.min.css";
import "/public/assets/font/flaticon_jio_-_influencer.css";
import "/public/assets/css/style.css";
import Footer from "@/app/Footer";

export default function VideoShopDetailsPage() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);
  const videos = [
    { id: 1, img: "/assets/img/jo-video-1.jpg", price: 69 },
    { id: 2, img: "/assets/img/jo-video-2.jpg", price: 69 },
    { id: 3, img: "/assets/img/jo-video-3.jpg", price: 69 },
    { id: 4, img: "/assets/img/jo-video-4.jpg", price: 69 },
    { id: 5, img: "/assets/img/reel-thumb-3.jpg", price: 69 },
  ];
  return (
    <main>
      {/* Sidebar */}
      <div className="jo-sidebar">
        <div>
          <div className="jo-sidebar__heading d-flex justify-content-between align-items-center">
            <Link href="/">
              <Image
                src="/assets/img/logo.svg"
                alt="logo"
                width={120}
                height={50}
              />
            </Link>
            <button type="button" className="jo-sidebar-close-btn">
              <i className="flaticon-add-plus-button"></i>
            </button>
          </div>
          <div className="jo-header-nav-in-mobile"></div>
        </div>

        <div>
          <Link href="/about" className="jo-btn">
            <i className="flaticon-add-plus-button"></i>Follow Me
          </Link>
          <div className="tt-footer-top__socials jo-footer-top__socials jo-sidebar-socials">
            <Link href="#">
              <i className="flaticon-facebook-1"></i>
            </Link>
            <Link href="#">
              <i className="flaticon-twitter"></i>
            </Link>
            <Link href="#">
              <i className="flaticon-social-media"></i>
            </Link>
            <Link href="#">
              <i className="flaticon-youtube-1"></i>
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="jo-header jo-inner-header">
        <Link href="/">
          <Image
            src="/assets/img/logo.svg"
            alt="logo"
            width={120}
            height={50}
          />
        </Link>
        <div className="jo-header-right">
          <div className="jo-header-nav">
            <div className="to-go-to-sidebar-in-mobile">
              <nav>
                <Link href="/">Home</Link>
                <Link href="/about">About Me</Link>
                <div className="has-sub-menu relative">
                  <a role="button">Streaming Videos</a>
                  <ul className="jo-header-submenu">
                    <li>
                      <Link href="/videos-1">Streaming Videos 1</Link>
                    </li>
                    <li>
                      <Link href="/videos-2">Streaming Videos 2</Link>
                    </li>
                    <li>
                      <Link href="/videos-3">Streaming Videos 3</Link>
                    </li>
                    <li>
                      <Link href="/video-details">Streaming Video Details</Link>
                    </li>
                  </ul>
                </div>
                <div className="has-sub-menu relative">
                  <a role="button">Pages</a>
                  <ul className="jo-header-submenu">
                    <li>
                      <Link href="/video-shop">Video Shop</Link>
                    </li>
                    <li>
                      <Link href="/video-shop-details">Video Shop Details</Link>
                    </li>
                    <li>
                      <Link href="/service">Services</Link>
                    </li>
                    <li>
                      <Link href="/service-details">Service Details</Link>
                    </li>
                    <li>
                      <Link href="/checkout">Checkout</Link>
                    </li>
                    <li>
                      <Link href="/register">Sign Up</Link>
                    </li>
                    <li>
                      <Link href="/login">Sign In</Link>
                    </li>
                    <li>
                      <Link href="/pricing">Pricing</Link>
                    </li>
                  </ul>
                </div>
                <div className="has-sub-menu relative">
                  <a role="button">Blog</a>
                  <ul className="jo-header-submenu">
                    <li>
                      <Link href="/blog">Blogs</Link>
                    </li>
                    <li>
                      <Link href="/blog-details">Blog Details</Link>
                    </li>
                  </ul>
                </div>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
          </div>
          <div className="d-flex gap-2">
            <Link href="/about" className="jo-btn">
              <i className="flaticon-add-plus-button"></i>Follow Me
            </Link>
            <button className="jo-header-sidebar-open-btn jo-btn px-3 d-inline-block d-lg-none">
              <i className="flaticon-menu"></i>
            </button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Video Details</h1>
          <ul className="jo-breadcrumb-nav">
            <li>
              <Link href="#">Home</Link>
            </li>
            <li>
              <span>/</span>
            </li>
            <li className="current-page">Video Details</li>
          </ul>
        </div>
      </section>

      {/* Video Details */}
      <div className="jo-video-shop-details  ">
        <div className="jo-container ">
          <div className="row gy-4 ">
            <div className="col-xl-9 col-md-8 ">
              <div className="jo-video-shop-details-video-cover position-relative ">
                <Image
                  src="/assets/img/video-details-img.jpg"
                  alt="video-shop-details-video-cover"
                  width={850}
                  height={500}
                />
                <a
                  href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg"
                  data-fslightbox
                  className="jo-video-card__btn"
                >
                  <i className="flaticon-play"></i>
                </a>
              </div>
              <h3 className="jo-video-shop-details-title">
                Epic Pool Fails with My Family Challenge*
              </h3>
              <p className="jo-video-shop-details-descr">
                ontrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC, making it over 2000 years old. Richard McClintock, a
                Latin professor at Hampden-Sydney College in Virginia, looked up
                one of the more obscure Latin words, consectetur, from a Lorem
                Ipsum passage, and going through the cites of the word in
                classical literature, discovered the undoubtable source. ontrary
                to popular belief
              </p>
            </div>

            {/* Sidebar */}
            <div className="col-xl-3 col-md-4">
              <div className="jo-video-shop-sidebar jo-video-shop-details-sidebar p-0">
                <div className="jo-video-shop-details-video-info">
                  <h4 className="jo-video-shop-details-sidebar-title">
                    Video Size
                  </h4>
                  <p className="mb-0">3840 x 2160 px - MP4 - 379 MB</p>
                </div>
                <div className="jo-video-shop-details-video-info">
                  <h4 className="jo-video-shop-details-sidebar-title">Price</h4>
                  <p>
                    <b>$170</b> for this video clip
                  </p>
                  <Link href="/checkout" className="jo-btn">
                    <i className="flaticon-add-plus-button"></i> Continue With
                    Purchase
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Videos (Swiper) */}
    <section className="jo-inner-main-content jo-service-details-related-services">
      <div className="jo-container">
        {/* heading */}
        <div className="heading d-flex justify-content-between align-items-center gap-3 flex-wrap">
          <h2 className="jo-section-title text-center">You May Also Like</h2>
          <div className="jo-shop-related-videos-slider-nav fs-5">
            <button className="prev">
              <i className="flaticon-left-arrow"></i>
            </button>
            <button className="next">
              <i className="flaticon-right-arrow"></i>
            </button>
          </div>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".next",
            prevEl: ".prev",
          }}
          spaceBetween={20}
          slidesPerView={4}
       breakpoints={{
  320: { slidesPerView: 1 },
  768: { slidesPerView: 2 },
  992: { slidesPerView: 3 },
  1200: { slidesPerView: 4 }, 
}}
          className="jo-shop-related-videos-slider"
        >
          {videos.map((video) => (
            <SwiperSlide key={video.id}>
              <div className="jo-inner-video-card jo-inner-video-card-2 jo-video-shop-item">
                <div className="position-relative">
                  <Image
                    src={video.img}
                    alt={`Video ${video.id}`}
                    width={400}
                    height={300}
                    className="jo-video-card__img"
                  />
                  <a
                    href="https://youtu.be/vc3WCrgYpF0"
                    data-fslightbox="shop-videos"
                    className="jo-video-card__btn"
                  >
                    <i className="flaticon-play"></i>
                  </a>
                  <span className="premium-badge">
                    <i className="flaticon-premium-quality"></i>
                  </span>
                </div>
                <div className="jo-video-card__txt">
                  <div className="bottom">
                    <h5 className="mb-0">
                      <Link
                        href="/video-shop-details"
                        className="jo-video-card__title"
                      >
                        Smiley woman pop party studio medium shot
                      </Link>
                    </h5>
                    <div className="tt-video__infos jo-video-card__infos">
                      <span>${video.price}</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
