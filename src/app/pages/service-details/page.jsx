"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/app/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const relatedServices = [
  {
    id: 1,
    img: "/assets/img/jo-article-1.jpg",
    category: "Video Content",
    title: "High-Quality Product Photography",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 2,
    img: "/assets/img/jo-article-2.jpg",
    category: "Brand Challenge",
    title: "Stunning Visuals for Your Products",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 3,
    img: "/assets/img/jo-article-3.jpg",
    category: "Features",
    title: "Dance Your Way to Brand Awareness",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 4,
    img: "/assets/img/jo-video-3.jpg",
    category: "By Admin",
    title: "High-Quality Product Photography",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  }
];

const sidebarServices = [
  "Dance Your Way Brand Awareness",
  "High-Quality Product Photography",
  "Stunning Visuals for Your Products",
  "Co-create Engaging Video Content",
  "Trending Challenges Your Brand",
  "Feature Your Product in My Videos"
];

export default function ServiceDetailsPage() {
  return (
    <main>
      {/* BREADCRUMB SECTION START */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Dance Your Way to Brand Awareness</h1>
          <ul className="jo-breadcrumb-nav">
            <li><Link href="/">Home</Link></li>
            <li><span>/</span></li>
            <li><Link href="/pages/services">Services</Link></li>
            <li><span>/</span></li>
            <li className="current-page">Dance Your Way to Brand Awareness</li>
          </ul>

          <div className="jo-circle-box">
            <span className="circle-1">
              <Image src="/assets/img/social-icon-1.png" alt="Social Media Icon" width={40} height={40} />
            </span>
            <span className="circle-2">
              <Image src="/assets/img/social-icon-2.png" alt="Social Media Icon" width={40} height={40} />
            </span>
            <span className="circle-3">
              <Image src="/assets/img/social-icon-3.png" alt="Social Media Icon" width={40} height={40} />
            </span>
            <span className="circle-4">
              <Image src="/assets/img/social-icon-4.png" alt="Social Media Icon" width={40} height={40} />
            </span>
          </div>
        </div>
      </section>
      {/* BREADCRUMB SECTION END */}

      {/* MAIN CONTENT SECTION START */}
      <div className="jo-inner-main-content">
        <div className="jo-container">
          <div className="row justify-content-center gy-2">
            <div className="col-lg-4 order-1 order-lg-0">
              <div className="jo-service-details-sidebar">
                <div className="jo-service-details-widget overflow-hidden">
                  <ul className="service-list">
                    {sidebarServices.map((service, index) => (
                      <li key={index}>
                        <Link 
                          href="/pages/service-details" 
                          className={index === 3 ? "current" : ""}
                        >
                          {service}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="jo-service-details-widget">
                  <div className="jo-service-details__cta">
                    <div className="img">
                      <Image 
                        src="/assets/img/service-details-sidebar-cta-bg.jpg" 
                        alt="image"
                        width={300}
                        height={200}
                      />
                    </div>
                    <div className="txt">
                      <div className="icon"><i className="flaticon-phone-1"></i></div>
                      <span className="title">Contact With Me</span>
                      <a href="tel:9103214568520">+91 0321 456 8520</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8 order-0 order-lg-1">
              <div className="jo-service-details-txt">
                <div className="jo-service-details-cover-img">
                  <Image 
                    src="/assets/img/service-details-img.jpg" 
                    alt="cover image"
                    width={800}
                    height={400}
                  />
                </div>
                <div className="jo-service-details__tag">
                  <span className="icon"><i className="flaticon-price-tag"></i></span>
                  <span className="txt">brand awareness</span>
                </div>
                <h2 className="jo-service-details__title">Dance Your Way to Brand Awareness</h2>
                <p className="jo-service-details__descr">
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam voluptatem. Ut enim ad minima veniam
                </p>
                <p className="jo-service-details__descr">
                  Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam voluptatem. Ut enim ad minima veniam
                </p>

                <h2 className="jo-service-details__title">Why do we use it?</h2>
                <p className="jo-service-details__descr">
                  There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don&apos;t look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn&apos;t anything embarrassing hidden in the middle of text. All the generators on the Internet tend to repeat predefined chunks as necessary,
                </p>
                <div className="jo-service-details__inner-imgs">
                  <div>
                    <Image 
                      src="/assets/img/service-details-img-1.jpg" 
                      alt="image"
                      width={400}
                      height={300}
                    />
                  </div>
                  <div>
                    <Image 
                      src="/assets/img/service-details-img-2.jpg" 
                      alt="image"
                      width={400}
                      height={300}
                    />
                  </div>
                </div>
                <p className="jo-service-details__descr">
                  Making this the first true generator on the Internet. It uses a dictionary of over combined with a handful of structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from injected humour, or non-characteristic words etc.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* MAIN CONTENT SECTION END */}

      {/* RELATED SECTION START */}
      <section className="jo-inner-main-content jo-service-details-related-services">
        <div className="jo-container">
          {/* heading */}
          <div className="heading">
            <h2 className="jo-section-title">Related Services</h2>
            <div className="jo-related-services-slider-nav">
              <button className="prev"><i className="flaticon-left-arrow"></i></button>
              <button className="next"><i className="flaticon-right-arrow"></i></button>
            </div>
          </div>

          {/* slider */}
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            loop={true}
            navigation={{
              prevEl: ".prev",
              nextEl: ".next",
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            className="jo-related-services-slider swiper"
          >
            {relatedServices.map((service) => (
              <SwiperSlide key={service.id} className="swiper-slide">
                <div className="jo-article jo-inner-service">
                  <div className="jo-article__img">
                    <Image 
                      src={service.img} 
                      alt="Service Image"
                      width={400}
                      height={300}
                    />
                  </div>

                  <div className="jo-article__txt">
                    <div className="jo-article__infos flex gap-x-[30px] mb-[16px]">
                      {/* single info */}
                      <div className="jo-article__info">
                        <span className="icon">
                          <i className={service.category === "By Admin" ? "flaticon-user" : "flaticon-price-tag"}></i>
                        </span>
                        <span className="text font-normal text-[14px] text-etGray">{service.category}</span>
                      </div>
                    </div>

                    <h4 className="jo-article__title">
                      <Link href={service.link}>{service.title}</Link>
                    </h4>

                    <p className="jo-service-descr">{service.description}</p>

                    <Link href={service.link} className="jo-btn">
                      <span className="icon">
                        <i className={service.id === 4 ? "flaticon-add" : "flaticon-add-plus-button"}></i>
                      </span> View Details
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
      {/* RELATED SECTION END */}

      <Footer />
    </main>
  );
}