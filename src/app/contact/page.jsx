"use client";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaClock } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import Footer from "../Footer";

export default function ContactPage() {
  return (
    <main>
      {/* Breadcrumb Section */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Contact Me</h1>
          <ul className="jo-breadcrumb-nav">
            <li>
              <Link href="/home">Home</Link>
            </li>
            <li><span>/</span></li>
            <li className="current-page">Contact Me</li>
          </ul>

          <div className="jo-circle-box">
            <span className="circle-1">
              <Image src="/assets/img/social-icon-1.png" alt="icon" width={50} height={50} />
            </span>
            <span className="circle-2">
              <Image src="/assets/img/social-icon-2.png" alt="icon" width={50} height={50} />
            </span>
            <span className="circle-3">
              <Image src="/assets/img/social-icon-3.png" alt="icon" width={50} height={50} />
            </span>
            <span className="circle-4">
              <Image src="/assets/img/social-icon-4.png" alt="icon" width={50} height={50} />
            </span>
          </div>
        </div>
      </section>

      {/* Contact Info */}
  <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Address */}
          <div className="jo-contact-info bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="icon mb-4">
              <FaMapMarkerAlt size={32} className="text-purple-600" />
            </div>
            <h3 className="title text-lg font-semibold mb-2">Our Address</h3>
            <p className="descr text-gray-600 text-sm">
              4517 Washington Ave. Manchester, Kentucky 39495
            </p>
          </div>

          {/* Email */}
          <div className="jo-contact-info bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="icon mb-4">
              <FaEnvelope size={32} className="text-purple-600" />
            </div>
            <h3 className="title text-lg font-semibold mb-2">
              <a href="mailto:info@example.com" className="hover:underline">
                info@example.com
              </a>
            </h3>
            <p className="descr text-gray-600 text-sm">
              Email us anytime for any kind of query.
            </p>
          </div>

          {/* Phone */}
          <div className="jo-contact-info bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="icon mb-4">
              <FaPhoneAlt size={32} className="text-purple-600" />
            </div>
            <h3 className="title text-lg font-semibold mb-2">
              <a href="tel:20866601112" className="hover:underline">
                Hot: +208-666-01112
              </a>
            </h3>
            <p className="descr text-gray-600 text-sm">
              24/7/365 priority Live Chat and ticketing support.
            </p>
          </div>

          {/* Opening Hours */}
          <div className="jo-contact-info bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <div className="icon mb-4">
              <FaClock size={32} className="text-purple-600" />
            </div>
            <h3 className="title text-lg font-semibold mb-2">Opening Hour</h3>
            <p className="descr text-gray-600 text-sm">
              <span>Sunday–Fri: 9 AM – 6 PM</span>
              <br />
              <span>Saturday: 9 AM – 4 PM</span>
            </p>
          </div>

        </div>
      </div>
    </section>

      {/* Contact Form */}
      <section className="jo-inner-contact-form-section">
        <div className="jo-container">
          <div className="row row-cols-lg-2 row-cols-1">
            <div className="col">
              <div>
                <h3 className="jo-inner-contact-from-left-title">Request a Consultation</h3>
                <div className="jo-inner-contact-img text-center">
                  <Image src="/assets/img/inner-contact-img.png" alt="Contact" width={400} height={400} />
                </div>
              </div>
            </div>
            <div className="col">
              <div className="jo-inner-contact-form-wrapper">
                <h3 className="jo-inner-contact-form-title">Get in Touch</h3>
                <form className="jo-inner-contact-form">
                  <div className="row g-lg-4 g-3 row-cols-sm-2">
                    <div><input type="text" placeholder="Full Name" /></div>
                    <div><input type="email" placeholder="Email Address" /></div>
                    <div><input type="tel" placeholder="Phone Number" /></div>
                    <div>
                      <div className="select-wrapper">
                        <select>
                          <option>Subject</option>
                          <option>Subject 1</option>
                          <option>Subject 2</option>
                          <option>Subject 3</option>
                          <option>Subject 4</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-sm-12 col-12">
                      <textarea placeholder="Messages"></textarea>
                    </div>
                  </div>
                  <div className="jo-checkout-agreement-wrapper">
                    <label>
                      <input type="checkbox" defaultChecked hidden />
                      <span className="txt">Collaboratively formulate principle capital. Progressively evolve user</span>
                    </label>
                  </div>
                  <button type="submit" className="submit-btn">
                    Submit Now <i className="flaticon-arrow-down-sign-to-navigate"></i>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
