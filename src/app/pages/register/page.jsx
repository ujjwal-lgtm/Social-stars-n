// pages/signup.js
"use client"
import Image from "next/image";
import Head from "next/head";
import { useState } from "react";
import Footer from "@/app/Footer";

export default function Signup() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <>
      
       <Head>
        <title>Sign Up</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Libraries CSS */}
        <link rel="stylesheet" href="/assets/font/flaticon_jio_-_influencer.css" />
        <link rel="stylesheet" href="/assets/vendor/bootstrap/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/vendor/swiper/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/vendor/splide/splide.min.css" />
        <link rel="stylesheet" href="/assets/vendor/plyr/plyr.css" />
        <link rel="stylesheet" href="/assets/vendor/slim-select/slimselect.css" />
        <link rel="stylesheet" href="/assets/vendor/no-ui-slider/nouislider.min.css" />
        {/* Custom CSS */}
        <link rel="stylesheet" href="/assets/css/style.css" />
      </Head>
      

      {/* Sidebar */}
      <div className="jo-sidebar">
        <div>
          <div className="jo-sidebar__heading d-flex justify-content-between align-items-center">
            <a href="#">
              <Image src="/assets/img/logo.svg" alt="logo" width={120} height={40} />
            </a>
            <button type="button" className="jo-sidebar-close-btn">
              <i className="flaticon-add-plus-button"></i>
            </button>
          </div>

          <div className="jo-header-nav-in-mobile"></div>
        </div>

        <div>
          <a href="about" className="jo-btn">
            <i className="flaticon-add-plus-button"></i>Follow Me
          </a>
          <div className="tt-footer-top__socials jo-footer-top__socials jo-sidebar-socials justify-content-start justify-content-sm-end">
            <a href="#"><i className="flaticon-facebook-1"></i></a>
            <a href="#"><i className="flaticon-twitter"></i></a>
            <a href="#"><i className="flaticon-social-media"></i></a>
            <a href="#"><i className="flaticon-youtube-1"></i></a>
          </div>
        </div>
      </div>

      {/* Header */}
     
      <main>
        {/* Breadcrumb */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Sign up</h1>
            <ul className="jo-breadcrumb-nav">
              <li><a href="/">Home</a></li>
              <li><span>/</span></li>
              <li className="current-page">Sign up</li>
            </ul>
            <div className="jo-circle-box">
              <span className="circle-1"><Image src="/assets/img/social-icon-1.png" alt="Social Media Icon" width={30} height={30} /></span>
              <span className="circle-2"><Image src="/assets/img/social-icon-2.png" alt="Social Media Icon" width={30} height={30} /></span>
              <span className="circle-3"><Image src="/assets/img/social-icon-3.png" alt="Social Media Icon" width={30} height={30} /></span>
              <span className="circle-4"><Image src="/assets/img/social-icon-4.png" alt="Social Media Icon" width={30} height={30} /></span>
            </div>
          </div>
        </section>

        {/* Signup Form */}
        <section className="jo-login jo-register">
          <div className="jo-auth-form-wrapper">
            <div className="heading">
              <Image src="/assets/img/logo-white.svg" alt="logo" width={120} height={40} />
            </div>

            <div className="bottom">
              <form onSubmit={handleSubmit}>
                <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} />
                <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} />
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
                <input type="password" name="password" placeholder="Enter Password" value={formData.password} onChange={handleChange} />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleChange} />
                <button type="submit" className="jo-btn">Create Account</button>
              </form>
              <p>Already have Membership? <a href="/pages/login">Sign in</a></p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
     <Footer />

      {/* Scripts */}
      <script src="/assets/vendor/bootstrap/bootstrap.bundle.min.js"></script>
      <script src="/assets/vendor/swiper/swiper-bundle.min.js"></script>
      <script src="/assets/vendor/splide/splide.min.js"></script>
      <script src="/assets/vendor/splide/splide-extension-auto-scroll.min.js"></script>
      <script src="/assets/vendor/slim-select/slimselect.min.js"></script>
      <script src="/assets/vendor/plyr/plyr.polyfilled.js"></script>
      <script src="/assets/vendor/no-ui-slider/nouislider.min.js"></script>
      <script src="/assets/vendor/fs-lightbox/fslightbox.js"></script>
      <script src="/assets/js/main.js"></script>
      <script src="/assets/js/accordion.js"></script>
    </>
  );
}
