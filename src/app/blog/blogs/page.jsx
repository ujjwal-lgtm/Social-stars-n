"use client";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/app/Footer";
import { FaShareAlt } from "react-icons/fa";

export default function BlogPage() {
  return (
    <>
      <main>
        {/* BREADCRUMB SECTION START */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Latest Blog</h1>
            <ul className="jo-breadcrumb-nav">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <span>/</span>
              </li>
              <li className="current-page">Latest Blog</li>
            </ul>

            <div className="jo-circle-box">
              <span className="circle-1">
                <Image
                  src="/assets/img/social-icon-1.png"
                  width={40}
                  height={40}
                  alt="Social Icon"
                />
              </span>
              <span className="circle-2">
                <Image
                  src="/assets/img/social-icon-2.png"
                  width={40}
                  height={40}
                  alt="Social Icon"
                />
              </span>
              <span className="circle-3">
                <Image
                  src="/assets/img/social-icon-3.png"
                  width={40}
                  height={40}
                  alt="Social Icon"
                />
              </span>
              <span className="circle-4">
                <Image
                  src="/assets/img/social-icon-4.png"
                  width={40}
                  height={40}
                  alt="Social Icon"
                />
              </span>
            </div>
          </div>
        </section>
        {/* BREADCRUMB SECTION END */}

        {/* MAIN CONTENT START */}
        <div className="jo-inner-blogs">
          <div className="jo-container">
            <div className="row gy-4">
              {/* LEFT SIDE BLOGS */}
              <div className="col-lg-8">
                {["1", "2", "3", "4"].map((n) => (
                  <div className="jo-inner-blog" key={n}>
                    <div className="jo-inner-blog-img">
                      <Image
                        src={`/assets/img/blog-${n}.jpg`}
                        alt={`blog-${n}`}
                        width={750}
                        height={400}
                      />
                    </div>
                    <div className="jo-inner-blog-infos">
                      <div className="author">
                        Written by: <span className="name">Marry Biden</span>
                      </div>
                      <div className="date">14/03/2024</div>
                    </div>
                    <h3 className="jo-inner-blog-title">
                      <Link href="/blog-details">
                        Life won’s one Beast air Over above all
                      </Link>
                    </h3>
                    <p className="jo-inner-blog-descr">
                      Consectetur adipisicing elit, sed do eiusmod tempor
                      incididunt ut labore et dolore magna aliqua.
                    </p>
                    <div className="jo-inner-blog-actions">
                      <Link
                        href="/blog-details"
                        className="inline-flex items-center gap-2 text-sm"
                      >
                        <span>→</span>
                      </Link>

                      <button className="jo-btn flex items-center gap-2 text-sm">
                        Share <FaShareAlt />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Pagination */}
                <div className="tt-channel-content-pagination d-flex justify-content-start align-items-center gap-2 mt-5">
                  <div className="pages">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Link
                        key={n}
                        href="#"
                        className={n === 1 ? "active" : ""}
                      >
                        {n}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <div className="col-lg-4">
                <div className="jo-inner-blogs-sidebar">
                  {/* Search */}
                  <div className="jo-inner-blogs-sidebar-widget">
                    <h2 className="jo-inner-blogs-sidebar-widget-title">
                      Search
                    </h2>
                    <form className="jo-inner-blogs-search-form">
                      <input type="search" placeholder="Search Here" />
                      <button type="submit">
                        <i className="flaticon-search"></i>
                      </button>
                    </form>
                  </div>

                  {/* Categories */}
                  <div className="jo-inner-blogs-sidebar-widget">
                    <h2 className="jo-inner-blogs-sidebar-widget-title">
                      Categories
                    </h2>
                    <div className="jo-inner-blogs-categories">
                      <Link href="/blog">Product Presentation (08)</Link>
                      <Link href="/blog">Dedicated Video Call (11)</Link>
                      <Link href="/blog">Trending Challenge (18)</Link>
                      <Link href="/blog">Dance Awareness (11)</Link>
                      <Link href="/blog">Photography (07)</Link>
                    </div>
                  </div>

                  {/* Popular Posts */}
                  <div className="jo-inner-blogs-sidebar-widget">
                    <h2 className="jo-inner-blogs-sidebar-widget-title">
                      Popular Posts
                    </h2>
                    <div className="jo-inner-blogs-sidebar-posts">
                      {["1", "2", "3"].map((n) => (
                        <div className="jo-inner-blogs-sidebar-post" key={n}>
                          <div className="img">
                            <Image
                              src={`/assets/img/jo-article-${n}.jpg`}
                              alt={`Post ${n}`}
                              width={100}
                              height={80}
                            />
                          </div>
                          <div className="txt">
                            <span className="date">
                              <i className="flaticon-calendar-1"></i> 14/03/2024
                            </span>
                            <h3 className="title">
                              <Link href="/blog-details">
                                How to get the first 100 customers
                              </Link>
                            </h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="jo-inner-blogs-sidebar-widget">
                    <h2 className="jo-inner-blogs-sidebar-widget-title">
                      Tags
                    </h2>
                    <div className="jo-inner-blogs-tags">
                      {[
                        "Marketing",
                        "Agency",
                        "Search Engine",
                        "Tech",
                        "Influencer",
                        "Advertising",
                        "Branding",
                      ].map((tag) => (
                        <Link key={tag} href="/blog">
                          {tag}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* MAIN CONTENT END */}
      </main>

      {/* FOOTER SECTION START */}
      <Footer />
      {/* FOOTER SECTION END */}
    </>
  );
}
