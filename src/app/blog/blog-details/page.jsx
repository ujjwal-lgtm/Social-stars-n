"use client";

import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import Footer from "@/app/Footer";

export default function BlogDetailsPage() {
  const popular = ["1", "2", "3"];
  const tags = [
    "Marketing",
    "Agency",
    "Search Engine",
    "Tech",
    "Influencer",
    "Advertising",
    "Branding",
  ];

  return (
    <main>
      {/* Breadcrumb */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Blog Details</h1>
          <ul className="jo-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span>/</span>
            </li>
            <li className="current-page">Blog Details</li>
          </ul>

          <div className="jo-circle-box">
            <span className="circle-1">
              <Image
                src="/assets/img/social-icon-1.png"
                alt="Social"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-2">
              <Image
                src="/assets/img/social-icon-2.png"
                alt="Social"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-3">
              <Image
                src="/assets/img/social-icon-3.png"
                alt="Social"
                width={40}
                height={40}
              />
            </span>
            <span className="circle-4">
              <Image
                src="/assets/img/social-icon-4.png"
                alt="Social"
                width={40}
                height={40}
              />
            </span>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="jo-inner-blogs">
        <div className="jo-container">
          <div className="row gy-4">
            <div className="col-lg-8">
              <div className="jo-blog-details">
                <div className="jo-inner-blog-img jo-blog-details-img">
                  <Image
                    src="/assets/img/blog-1.jpg"
                    alt="blog"
                    width={900}
                    height={500}
                  />
                </div>

                <div className="jo-blog-details-txt">
                  <div className="jo-inner-blog-infos">
                    <div className="author">
                      Written by: <span className="name">Marry biden</span>
                    </div>
                    <div className="date">14/03/2024</div>
                  </div>

                  <h3 className="jo-inner-blog-title">
                    <Link href="#">
                      Life won's one Beast air Over above all
                    </Link>
                  </h3>

                  <p className="jo-inner-blog-descr">
                    Consectetur adipisicing elit, sed do eiusmod tempor is
                    incididunt ut labore et dolore of magna aliqua. Ut enim ad
                    minim veniam, made of owl the quis nostrud exercitation
                    ullamco laboris nisi.
                  </p>

                  <ul>
                    <li>Technology Support Allows Erie non-profit to Serve.</li>
                    <li>Web design done Delightful Visualization</li>
                    <li>
                      Software Makes Your Profit Double if You Scale Properly.
                    </li>
                  </ul>

                  <p>
                    Vivamus condimentum a sem nec vehicula. In congue feugiat
                    molestie. Aliquam nec nulla neque. Donec ac ipsum in neque
                    efficitur pulvinar vitae sagittis tortor.
                  </p>

                  <div className="jo-blog-details-inner-imgs">
                    <Image
                      src="/assets/img/blog-3.jpg"
                      alt="Inner"
                      width={420}
                      height={280}
                    />
                    <Image
                      src="/assets/img/blog-2.jpg"
                      alt="Inner"
                      width={420}
                      height={280}
                    />
                  </div>
                  <p>
                    The is ipsum dolor sit amet consectetur adipiscing elit.
                    Fusce eleifend porta arcu In hac habitasse the is platea
                    augue thelorem turpoi dictumst. In lacus libero faucibus at
                    malesuada sagittis placerat eros sed istincidunt augue ac
                    ante rutrum sed the is sodales augue consequat.
                  </p>
                  <blockquote>
                    Pellentesque sollicitudin congue dolor non aliquam. Morbi
                    volutpat, nisi vel ultricies urnacondimentum, sapien neque
                    lobortis tortor, quis efficitur mi ipsum eu metus.
                    <img
                      src="/assets/img/quotation-icon-2.svg"
                      alt="quotation icon"
                      className="quotation-icon"
                    />
                  </blockquote>

                  <p>
                    Consectetur adipisicing elit, sed do eiusmod tempor
                    incididunt ut labore et dolore of magna aliqua. Ut enim ad
                    minim veniam, made of owl the quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea dolor commodo
                    consequat. Duis aute irure and dolor in reprehenderit.
                  </p>
                </div>

                {/* actions */}
                <div className="jo-blog-details-actions">
                  <div className="tags-wrapper">
                    <h4 className="title">Tags:</h4>
                    <div className="tags">
                      <Link href="#">Reseller</Link>
                      <Link href="#">Hosting</Link>
                      <Link href="#">WP Hosting</Link>
                    </div>
                  </div>

                  <div className="share">
                  
                    <div className="share">
  <h4 className="title">Share:</h4>
  <div className="share-options flex gap-3">
    <Link href="#"><FaFacebookF /></Link>
    <Link href="#"><FaTwitter /></Link>
    <Link href="#"><FaInstagram /></Link>
    <Link href="#"><FaYoutube /></Link>
  </div>
</div>
                  </div>
                </div>

                {/* comments */}
                <div className="jo-blog-comments">
                  <h4 className="jo-blog-comments-title">02 Comments</h4>

                  <div className="comments">
                    <div className="jo-blog-comment">
                      <div className="jo-blog-comment-user-img">
                        <Image
                          src="/assets/img/user-5.png"
                          alt="user"
                          width={64}
                          height={64}
                        />
                      </div>
                      <div className="jo-blog-comment-txt">
                        <div className="heading">
                          <h5 className="name">Ralph edwards</h5>
                          <span className="date">
                            March 20, 2023 at 2:37 pm
                          </span>
                        </div>
                        <p className="descr">
                          Neque porro est qui dolorem ipsum quia quaed inventor
                          veritatis...
                        </p>
                        <button className="reply-btn">Reply</button>
                      </div>
                    </div>

                    <div className="jo-blog-comment">
                      <div className="jo-blog-comment-user-img">
                        <Image
                          src="/assets/img/user-6.png"
                          alt="user"
                          width={64}
                          height={64}
                        />
                      </div>
                      <div className="jo-blog-comment-txt">
                        <div className="heading">
                          <h5 className="name">Ralph edwards</h5>
                          <span className="date">
                            March 20, 2023 at 2:37 pm
                          </span>
                        </div>
                        <p className="descr">
                          Neque porro est qui dolorem ipsum quia quaed inventor
                          veritatis...
                        </p>
                        <button className="reply-btn">Reply</button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* comment form */}
                <div className="jo-blog-comment-form-wrapper">
                  <h3 className="jo-blog-comment-form-title">
                    Leave a Comment
                  </h3>
                  <form className="jo-blog-comment-form">
                    <div className="row g-4 row-cols-sm-2">
                      <div>
                        <label htmlFor="jo-blog-comment-name">Your Name*</label>
                        <input
                          type="text"
                          name="name"
                          id="jo-blog-comment-name"
                          placeholder="Your Name"
                        />
                      </div>
                      <div>
                        <label htmlFor="jo-blog-comment-email">
                          Your Email*
                        </label>
                        <input
                          type="email"
                          name="email"
                          id="jo-blog-comment-email"
                          placeholder="Your Email"
                        />
                      </div>
                      <div className="col-sm-12 col-12">
                        <label htmlFor="jo-blog-comment-comment">
                          Write Comment*
                        </label>
                        <textarea
                          name="comment"
                          id="jo-blog-comment-comment"
                          placeholder="Write Comment"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="jo-comment-form-submit-btn"
                    >
                      Post Comment  → <i className="flaticon-arrow-right-1" />
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* RIGHT SIDEBAR - the part you pasted (included) */}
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
                      <i className="flaticon-search" />
                    </button>
                  </form>
                </div>

                {/* Categories */}
                <div className="jo-inner-blogs-sidebar-widget">
                  <h2 className="jo-inner-blogs-sidebar-widget-title">
                    Categories
                  </h2>
                  <div className="jo-inner-blogs-categories">
                    <Link href="/blog">
                      Product Presentation <span>(08)</span>
                    </Link>
                    <Link href="/blog">
                      Dedicated Video Call <span>(11)</span>
                    </Link>
                    <Link href="/blog">
                      Trending Challenge <span>(18)</span>
                    </Link>
                    <Link href="/blog">
                      Dance Awareness <span>(11)</span>
                    </Link>
                    <Link href="/blog">
                      Photography <span>(07)</span>
                    </Link>
                  </div>
                </div>

                {/* Popular Posts */}
                <div className="jo-inner-blogs-sidebar-widget">
                  <h2 className="jo-inner-blogs-sidebar-widget-title">
                    Popular Posts
                  </h2>
                  <div className="jo-inner-blogs-sidebar-posts">
                    {popular.map((n) => (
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
                            <i className="flaticon-calendar-1" /> 14/03/2024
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
                  <h2 className="jo-inner-blogs-sidebar-widget-title">Tags</h2>
                  <div className="jo-inner-blogs-tags">
                    {tags.map((tag) => (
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
      <Footer />
    </main>
  );
}
