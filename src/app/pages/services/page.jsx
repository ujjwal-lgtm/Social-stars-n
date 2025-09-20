"use client";

import Link from "next/link";
import Image from "next/image";
import Footer from "@/app/Footer";
import { useState } from "react";

const services = [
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
    category: "Video Content",
    title: "Stunning Visuals for Your Products",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 3,
    img: "/assets/img/jo-article-3.jpg",
    category: "Video Content",
    title: "Dance Your Way to Brand Awareness",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 4,
    img: "/assets/img/service-1.jpg",
    category: "Video Content",
    title: "Co-create Engaging Video Content",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 5,
    img: "/assets/img/service-2.jpg",
    category: "Video Content",
    title: "Trending Challenges with Your Brand",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  },
  {
    id: 6,
    img: "/assets/img/service-3.jpg",
    category: "Video Content",
    title: "Feature Your Product in My Videos",
    description: "the perfect set of skills for your next project Work with the world's best freelancing talent",
    link: "/pages/service-details"
  }
];

const features = [
  {
    icon: "flaticon-promotion",
    title: "Product Promotions"
  },
  {
    icon: "flaticon-influencer",
    title: "Influencer Discovery"
  },
  {
    icon: "flaticon-content",
    title: "Content Creation"
  },
  {
    icon: "flaticon-campaign",
    title: "Campaign Management"
  }
];

const faqs = [
  {
    id: 1,
    question: "What is an OTT platform?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex."
  },
  {
    id: 2,
    question: "How do I sign up for an account?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex."
  },
  {
    id: 3,
    question: "What devices can I use to watch content?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex."
  },
  {
    id: 4,
    question: "How many devices can I stream on simultaneously?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex.",
    isOpen: true
  },
  {
    id: 5,
    question: "How do I download content for offline viewing?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex."
  },
  {
    id: 6,
    question: "What are the subscription plans available?",
    answer: "Nullam faucibus eleifend mi eu varius. Integer vel tincidunt massa, quis semper odio. Mauris et mollis quam. Nullam fringilla erat id ante commodo sodales. In maximus ultrices euismod. Vivamus porta justo ex."
  }
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(4); // FAQ 4 is open by default

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <main>
      {/* BREADCRUMB SECTION START */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">My Services</h1>
          <ul className="jo-breadcrumb-nav">
            <li><Link href="/">Home</Link></li>
            <li><span>/</span></li>
            <li className="current-page">services</li>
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

      {/* SERVICE SECTION START */}
      <section className="jo-inner-services">
        <div className="jo-container">
          <div className="row g-4 row-cols-2 row-cols-lg-3">
            {services.map((service) => (
              <div key={service.id} className="col-xxs-12">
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
                        <span className="icon"><i className="flaticon-price-tag"></i></span>
                        <span className="text font-normal text-[14px] text-etGray">{service.category}</span>
                      </div>
                    </div>

                    <h4 className="jo-article__title">
                      <Link href={service.link}>{service.title}</Link>
                    </h4>

                    <p className="jo-service-descr">{service.description}</p>

                    <Link href={service.link} className="jo-btn">
                      <span className="icon"><i className="flaticon-add-plus-button"></i></span> View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* SERVICE SECTION END */}

      {/* FEATURES SECTION START */}
      <div className="jo-inner-features">
        <div className="jo-container">
          <div className="row g-4 row-cols-2 row-cols-md-3 row-cols-lg-4">
            {features.map((feature, index) => (
              <div key={index} className="jo-inner-feature">
                <div className="icon"><i className={feature.icon}></i></div>
                <h2 className="title">{feature.title}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* FEATURES SECTION END */}

      {/* FAQ SECTION START */}
      <section className="jo-inner-faq">
        <div className="jo-container">
          <h2 className="jo-section-title text-center">Frequently Ask Questions</h2>
          <div className="sa-accordion tt-accordion">
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className={`sa-single-accordion-item ${openFaq === faq.id ? 'open' : ''}`}
              >
                <div 
                  className="sa-single-accordion-item__header"
                  onClick={() => toggleFaq(faq.id)}
                >
                  <div className="left">
                    <h5 className="order-num">{faq.id.toString().padStart(2, '0')}</h5>
                    <h5 className="sa-single-accordion-item__title">{faq.question}</h5>
                  </div>
                  <span className="icon"><i className="flaticon-right-arrow"></i></span>
                </div>

                <div className="sa-single-accordion-item__body">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* FAQ SECTION END */}

      <Footer />
    </main>
  );
}