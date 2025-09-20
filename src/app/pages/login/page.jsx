// app/login/page.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // ✅ CSS is safe for SSR
import Footer from "@/app/Footer";

export default function LoginPage() {
  useEffect(() => {
    // ✅ Load Bootstrap JS + vendor scripts only in browser
    const loadScripts = async () => {
      try {
        await import("bootstrap/dist/js/bootstrap.bundle.min.js");
        await import("/public/assets/vendor/swiper/swiper-bundle.min.js");
        await import("/public/assets/vendor/splide/splide.min.js");
        await import(
          "/public/assets/vendor/splide/splide-extension-auto-scroll.min.js"
        );
        await import("/public/assets/vendor/slim-select/slimselect.min.js");
        await import("/public/assets/vendor/plyr/plyr.polyfilled.js");
        await import("/public/assets/vendor/no-ui-slider/nouislider.min.js");
        await import("/public/assets/vendor/fs-lightbox/fslightbox.js");
        await import("/public/assets/js/main.js");
        await import("/public/assets/js/accordion.js");
        console.log("✅ All vendor scripts loaded");
      } catch (err) {
        console.error("❌ Script load error:", err);
      }
    };

    loadScripts();
  }, []);

  return (
    <>
      {/* ✅ Page Title */}
      <title>Login</title>

      {/* ================= HEADER ================= */}
  

      {/* ================= BREADCRUMB ================= */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Log in</h1>
          <ul className="jo-breadcrumb-nav">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span>/</span>
            </li>
            <li className="current-page">Log in</li>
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

      {/* ================= LOGIN FORM ================= */}
      <section className="jo-login">
        <div className="jo-auth-form-wrapper">
          <div className="heading">
            <Image
              src="/assets/img/logo-white.svg"
              alt="logo"
              width={120}
              height={40}
            />
          </div>
          <div className="bottom">
            <form>
              <input
                type="email"
                name="jo-login-email"
                placeholder="Email Address"
                required
              />
              <input
                type="password"
                name="jo-login-password"
                placeholder="Enter Password"
                required
              />
              <button type="button" className="forget-password-btn">
                Forgot Your Password?
              </button>
              <button type="submit" className="jo-btn">
                Sign in
              </button>
            </form>
            <p>
              Don&apos;t have Membership?{" "}
              <Link href="/pages/register">Create Account</Link>
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
   <Footer />
    </>
  );
}
