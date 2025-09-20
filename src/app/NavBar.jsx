"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <header className="jo-header jo-inner-header sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        {/* ✅ Logo */}
        <Link href="/">
          <Image
            src="/assets/img/logo.svg"
            alt="Logo"
            width={140}
            height={60}
            priority
            style={{ height: "auto" }}
          />
        </Link>

        {/* ✅ Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 ml-12 text-sm font-medium">
          <Link href="/" className="text-black hover:!text-red-500 transition">
            Home
          </Link>
          <Link href="/about" className="text-black hover:!text-red-500 transition">
            About Me
          </Link>

          {/* Streaming Videos dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-black hover:!text-red-500 transition">
              Streaming Videos
            </button>
            <ul className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 text-sm">
              <li><Link href="/streaming/video-1" className="block px-4 py-2 hover:!text-red-500">Streaming Videos 1</Link></li>
              <li><Link href="/streaming/video-2" className="block px-4 py-2 hover:!text-red-500">Streaming Videos 2</Link></li>
              <li><Link href="/streaming/video-3" className="block px-4 py-2 hover:!text-red-500">Streaming Videos 3</Link></li>
              <li><Link href="/streaming/video-details" className="block px-4 py-2 hover:!text-red-500">Video Details</Link></li>
            </ul>
          </div>

          {/* Pages dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-black hover:!text-red-500 transition">
              Pages
            </button>
            <ul className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-56 text-sm">
              <li><Link href="/pages/video-shop" className="block px-4 py-2 hover:!text-red-500">Video Shop</Link></li>
              <li><Link href="/pages/video-shop-details" className="block px-4 py-2 hover:!text-red-500">Video Shop Details</Link></li>
              <li><Link href="/pages/services" className="block px-4 py-2 hover:!text-red-500">Services</Link></li>
              <li><Link href="/pages/service-details" className="block px-4 py-2 hover:!text-red-500">Service Details</Link></li>
              <li><Link href="/pages/checkout" className="block px-4 py-2 hover:!text-red-500">Checkout</Link></li>
              <li><Link href="/pages/register" className="block px-4 py-2 hover:!text-red-500">Sign Up</Link></li>
              <li><Link href="/pages/login" className="block px-4 py-2 hover:!text-red-500">Sign In</Link></li>
              <li><Link href="/pages/pricing" className="block px-4 py-2 hover:!text-red-500">Pricing</Link></li>
            </ul>
          </div>

          {/* Blog dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 text-black hover:!text-red-500 transition">
              Blog
            </button>
            <ul className="absolute left-0 top-full hidden group-hover:block bg-white shadow-lg rounded-md w-40 text-sm">
              <li><Link href="/blog/blogs" className="block px-4 py-2 hover:!text-red-500">Blogs</Link></li>
              <li><Link href="/blog/blog-details" className="block px-4 py-2 hover:!text-red-500">Blog Details</Link></li>
            </ul>
          </div>

          <Link href="/contact" className="text-black hover:!text-red-500 transition">
            Contact
          </Link>
        </nav>

        {/* ✅ Right Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/pages/login"
            className="px-4 py-2 rounded-md font-medium text-white text-sm bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 transition"
          >
            Login/Register
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-xl"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ✅ Mobile Sidebar */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-md p-6 text-sm">
          <nav className="flex flex-col gap-4">
            <Link href="/" className="hover:!text-red-500">Home</Link>
            <Link href="/about" className="hover:!text-red-500">About Me</Link>

            {/* Mobile Streaming Videos */}
            <button
              className="flex justify-between items-center hover:!text-red-500"
              onClick={() => toggleDropdown("videos")}
            >
              Streaming Videos <FaChevronDown />
            </button>
            {openDropdown === "videos" && (
              <div className="ml-4 flex flex-col gap-2">
                <Link href="/streaming/video-1" className="hover:!text-red-500">Streaming Videos 1</Link>
                <Link href="/streaming/video-2" className="hover:!text-red-500">Streaming Videos 2</Link>
                <Link href="/streaming/video-3" className="hover:!text-red-500">Streaming Videos 3</Link>
                <Link href="/streaming/video-details" className="hover:!text-red-500">Video Details</Link>
              </div>
            )}

            {/* Mobile Pages */}
            <button
              className="flex justify-between items-center hover:!text-red-500"
              onClick={() => toggleDropdown("pages")}
            >
              Pages <FaChevronDown />
            </button>
            {openDropdown === "pages" && (
              <div className="ml-4 flex flex-col gap-2">
                <Link href="/pages/video-shop" className="hover:!text-red-500">Video Shop</Link>
                <Link href="/pages/video-shop-details" className="hover:!text-red-500">Video Shop Details</Link>
                <Link href="/pages/services" className="hover:!text-red-500">Services</Link>
                <Link href="/pages/service-details" className="hover:!text-red-500">Service Details</Link>
                <Link href="/pages/checkout" className="hover:!text-red-500">Checkout</Link>
                <Link href="/pages/register" className="hover:!text-red-500">Sign Up</Link>
                <Link href="/pages/login" className="hover:!text-red-500">Sign In</Link>
                <Link href="/pages/pricing" className="hover:!text-red-500">Pricing</Link>
              </div>
            )}

            {/* Mobile Blog */}
            <button
              className="flex justify-between items-center hover:!text-red-500"
              onClick={() => toggleDropdown("blog")}
            >
              Blog <FaChevronDown />
            </button>
            {openDropdown === "blog" && (
              <div className="ml-4 flex flex-col gap-2">
                <Link href="/blog/blogs" className="hover:!text-red-500">Blogs</Link>
                <Link href="/blog/blog-details" className="hover:!text-red-500">Blog Details</Link>
              </div>
            )}

            <Link href="/contact" className="hover:!text-red-500">
              Contact
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

// import React from 'react'

// function NavBar() {
//   return (
//     <div>NavBar</div>
//   )
// }

// export default NavBar