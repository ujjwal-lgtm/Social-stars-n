"use client";

import Image from "next/image";
import Link from "next/link";
import Footer from '../../Footer'

export default function PricingPage() {
  return (
    <main>
      {/* Breadcrumb Section */}
      <section className="jo-breadcrumb">
        <div className="container">
          <h1 className="jo-page-title jo-section-title">Pricing Plan</h1>
          <ul className="jo-breadcrumb-nav">
            <li><Link href="/">Home</Link></li>
            <li><span>/</span></li>
            <li className="current-page">Pricing Plan</li>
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

      {/* Pricing Plans Section */}
      <div className="jo-inner-main-content">
        <div className="jo-container">
          <div className="row g-4 jo-inner-pricing-row row-cols-lg-3 row-cols-sm-2">

            {/* Plan 1 */}
            <div className="col">
              <div className="jo-inner-pricing-plan">
                <div className="plan-icon">
                  <Image src="/assets/img/pricing-plan-icon.svg" alt="icon" width={40} height={40} />
                </div>
                <div className="heading">
                  <div className="left">
                    <h3 className="title">Basic Plan</h3>
                    <span className="sub-title">Collaboratively formulate</span>
                  </div>
                  <div className="right"><span className="price">$29</span></div>
                </div>
                <ul className="plan-features">
                  <li>Amazon Prime Video</li>
                  <li>Disney+ Basic (With Ads)</li>
                  <li>Limited content, ads included</li>
                  <li>Unlimited Application Installation</li>
                  <li>Unlimited Download Data</li>
                  <li>Additional sports and entertainment</li>
                </ul>
                <Link href="/checkout" className="jo-inner-pricing-plan-btn">
                  Get Started Now <i className="flaticon-right-arrow"></i>
                </Link>
              </div>
            </div>

            {/* Plan 2 */}
            <div className="col">
              <div className="jo-inner-pricing-plan">
                <div className="plan-icon">
                  <Image src="/assets/img/pricing-plan-icon.svg" alt="icon" width={40} height={40} />
                </div>
                <div className="heading">
                  <div className="left">
                    <h3 className="title">Standard Plan</h3>
                    <span className="sub-title">Collaboratively formulate</span>
                  </div>
                  <div className="right"><span className="price">$49</span></div>
                </div>
                <ul className="plan-features">
                  <li>Amazon Prime Video</li>
                  <li>Disney+ Basic (With Ads)</li>
                  <li>Limited content, ads included</li>
                  <li>Unlimited Application Installation</li>
                  <li>Unlimited Download Data</li>
                  <li>Additional sports and entertainment</li>
                </ul>
                <Link href="/checkout" className="jo-inner-pricing-plan-btn">
                  Get Started Now <i className="flaticon-right-arrow"></i>
                </Link>
              </div>
            </div>

            {/* Plan 3 */}
            <div className="col">
              <div className="jo-inner-pricing-plan">
                <div className="plan-icon">
                  <Image src="/assets/img/pricing-plan-icon.svg" alt="icon" width={40} height={40} />
                </div>
                <div className="heading">
                  <div className="left">
                    <h3 className="title">Premium Plan</h3>
                    <span className="sub-title">Collaboratively formulate</span>
                  </div>
                  <div className="right"><span className="price">$79</span></div>
                </div>
                <ul className="plan-features">
                  <li>Amazon Prime Video</li>
                  <li>Disney+ Basic (With Ads)</li>
                  <li>Limited content, ads included</li>
                  <li>Unlimited Application Installation</li>
                  <li>Unlimited Download Data</li>
                  <li>Additional sports and entertainment</li>
                </ul>
                <Link href="/checkout" className="jo-inner-pricing-plan-btn">
                  Get Started Now <i className="flaticon-right-arrow"></i>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
