"use client";
import Footer from "@/app/Footer";
import Image from "next/image";
import Link from "next/link";


export default function Checkout() {
  return (
    <>
      {/* HEADER */}
      <header className="jo-header jo-inner-header">
        <Link href="/">
          <Image src="/assets/img/logo.svg" alt="logo" width={120} height={40} />
        </Link>
        <div className="jo-header-right">
          <div className="jo-header-nav">
            <div className="to-go-to-sidebar-in-mobile">
              <nav>
                <Link href="/">Home</Link>
                <Link href="/about">About Me</Link>

                <div className="has-sub-menu relative">
                  <a role="button">Streaming Videos</a>
                  <ul className="jo-header-submenu">
                    <li><Link href="/videos-1">Streaming Videos 1</Link></li>
                    <li><Link href="/videos-2">Streaming Videos 2</Link></li>
                    <li><Link href="/videos-3">Streaming Videos 3</Link></li>
                    <li><Link href="/video-details">Streaming Video Details</Link></li>
                  </ul>
                </div>

                <div className="has-sub-menu relative">
                  <a role="button">Pages</a>
                  <ul className="jo-header-submenu">
                    <li><Link href="/video-shop">Video Shop</Link></li>
                    <li><Link href="/video-shop-details">Video Shop Details</Link></li>
                    <li><Link href="/service">Services</Link></li>
                    <li><Link href="/service-details">Service Details</Link></li>
                    <li><Link href="/checkout">Checkout</Link></li>
                    <li><Link href="/register">Sign Up</Link></li>
                    <li><Link href="/login">Sign In</Link></li>
                    <li><Link href="/pricing">Pricing</Link></li>
                  </ul>
                </div>

                <div className="has-sub-menu relative">
                  <a role="button">Blog</a>
                  <ul className="jo-header-submenu">
                    <li><Link href="/blog">Blogs</Link></li>
                    <li><Link href="/blog-details">Blog Details</Link></li>
                  </ul>
                </div>
                <Link href="/contact">Contact</Link>
              </nav>
            </div>
          </div>
          <div className="d-flex gap-2">
            <Link href="/about" className="jo-btn">
              <i className="flaticon-add-plus-button"></i>Follow Me
            </Link>
            <button className="jo-header-sidebar-open-btn jo-btn px-3 d-inline-block d-lg-none">
              <i className="flaticon-menu"></i>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main>
        {/* BREADCRUMB */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Checkout</h1>
            <ul className="jo-breadcrumb-nav">
              <li><Link href="/">Home</Link></li>
              <li><span>/</span></li>
              <li className="current-page">Checkout</li>
            </ul>
          </div>
        </section>

        {/* CHECKOUT FORM */}
        <div className="jo-checkout-wrapper">
          <form className="jo-checkout-form">
            {/* Create Account */}
            <div className="form-block">
              <h3 className="block-title">Create An Account</h3>
              <div><input type="email" placeholder="Email Address" /></div>
              <div><input type="password" placeholder="Enter Password" /></div>
              <p>Already a Member? <Link href="/login">Sign in</Link></p>
            </div>

            {/* Billing Info */}
            <div className="form-block">
              <h3 className="block-title">Billing Information</h3>
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
              <input type="text" placeholder="Address" />
              <input type="text" placeholder="Select Country" />
              <input type="text" placeholder="Postal Code" />
              <input type="text" placeholder="Phone Number" />
            </div>

            {/* Payment Info */}
            <div className="form-block">
              <h3 className="block-title">Payment Information</h3>
              <div className="jo-checkout-payment-methods jo-radio">
                <label>
                  <input type="radio" name="payment" className="hidden" defaultChecked />
                  <span className="content">
                    <span className="txt">Credit Card</span>
                    <span className="icon">
                      <Image src="/assets/img/card-img.png" alt="card" width={40} height={20} />
                    </span>
                  </span>
                </label>
                <label>
                  <input type="radio" name="payment"  className="hidden"/>
                  <span className="content">
                    <span className="txt">Paypal</span>
                    <span className="icon">
                      <Image src="/assets/img/paypal-img.png" alt="paypal" width={40} height={20} />
                    </span>
                  </span>
                </label>
                <p>This card will be saved to your account.</p>
              </div>

              <textarea placeholder="Write a note" className="jo-checkout-note"></textarea>

              <div className="jo-checkout-total">
                <h4>Total</h4>
                <span className="number">$149.00 USD</span>
              </div>

              <div className="jo-checkout-agreement-wrapper">
                <label>
                  <input type="checkbox" className="hidden" defaultChecked />
                  <span className="txt">Yes, I want emails with visual inspiration, special offers and more – I understand I can opt-out at any time from my account.</span>
                </label>
              </div>

              <button type="submit" className="jo-btn">I Agree & Pay Now</button>
            </div>
          </form>
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </>
  );
}
