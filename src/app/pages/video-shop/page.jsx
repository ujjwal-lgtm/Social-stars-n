"use client";

import Link from "next/link";
import Image from "next/image";
import PriceFilter from "@/app/components/PriceFilter";
import Footer from "@/app/Footer";

export default function VideoShopPage() {
  return (
    <main>
      {/* BREADCRUMB SECTION START */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Single Video Shop</h1>
          <ul className="jo-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span>/</span>
            </li>
            <li className="current-page">Single Video Shop</li>
          </ul>

          <div className="jo-circle-box">
            <span className="circle-1">
              <Image
                src="/assets/img/social-icon-1.png"
                alt="Social Media Icon"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-2">
              <Image
                src="/assets/img/social-icon-2.png"
                alt="Social Media Icon"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-3">
              <Image
                src="/assets/img/social-icon-3.png"
                alt="Social Media Icon"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-4">
              <Image
                src="/assets/img/social-icon-4.png"
                alt="Social Media Icon"
                width={40}
                height={40}
              />
            </span>
          </div>
        </div>
      </section>
      {/* BREADCRUMB SECTION END */}

      {/* PRODUCT SHOP */}
      <div className="jo-video-shop">
        <div className="jo-container">
          <div className="row gy-4">
            {/* LEFT SIDEBAR */}
            <div className="col-xl-3 col-md-4">
              <div className="jo-video-shop-sidebar">
                {/* Search */}
                <div className="jo-video-shop-search">
                  <h3 className="jo-video-shop-sidebar-widget-title">
                    Video Search
                  </h3>
                  <form className="jo-video-shop-search-form">
                    <input
                      type="text"
                      name="video-search"
                      placeholder="Search Videos"
                    />
                    <button>
                      <i className="flaticon-search"></i>
                    </button>
                  </form>
                </div>

                {/* Price Filter */}
              <PriceFilter />

                {/* Categories */}
                <div className="jo-video-shop-categories">
                  <h3 className="jo-video-shop-sidebar-widget-title">
                    Video Categories
                  </h3>
                  <div className="jo-video-shop-categories-link">
                    <Link href="#">Lifestyle</Link>
                    <Link href="#">Beauty & Fashion</Link>
                    <Link href="#">Fitness & Health</Link>
                    <Link href="#">Food & Cooking</Link>
                    <Link href="#">Tech & Gadgets</Link>
                    <Link href="#">Entertainment</Link>
                  </div>
                </div>

                {/* Status */}
                <div className="jo-video-shop-video-status">
                  <h3 className="jo-video-shop-sidebar-widget-title">
                    Video Status
                  </h3>
                  <form className="jo-video-shop-video-status-form">
                    <div>
                      <label htmlFor="premium-videos">
                        <input
                          type="radio"
                          name="video-status"
                          id="premium-videos"
                          defaultChecked
                          hidden
                        />
                        <span>Premium Videos</span>
                      </label>
                    </div>
                    <div>
                      <label htmlFor="free-videos">
                        <input
                          type="radio"
                          name="video-status"
                          id="free-videos"
                          hidden
                        />
                        <span>Free Videos</span>
                      </label>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* SHOP VIDEOS */}
            <div className="col-xl-9 col-md-8">
              <div className="row row-cols-lg-3 row-cols-2 row-cols-xxs-1 jo-video-shop-row">
                {["1", "2", "3", "4", "5", "6"].map((n) => (
                  <div className="col" key={n}>
                    <div className="jo-inner-video-card jo-inner-video-card-2 jo-video-shop-item">
                      <div className="position-relative">
                        <Image
                          src={`/assets/img/jo-video-${n}.jpg`}
                          alt={`Video ${n}`}
                          width={400}
                          height={300}
                          className="jo-video-card__img"
                        />
                        <Link
                          href="https://youtu.be/vc3WCrgYpF0"
                          data-fslightbox="shop-videos"
                          className="jo-video-card__btn"
                        >
                          <i className="flaticon-play"></i>
                        </Link>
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
                            <span>69$</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="tt-channel-content-pagination d-flex justify-content-center align-items-center gap-2 mt-5">
                <button>
                  <i className="flaticon-left-arrow"></i>
                </button>
                <div className="pages">
                  <Link href="#" className="active">
                    1
                  </Link>
                  <Link href="#">2</Link>
                  <Link href="#">3</Link>
                  <Link href="#">4</Link>
                  <Link href="#">5</Link>
                </div>
                <button>
                  <i className="flaticon-right-arrow"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
