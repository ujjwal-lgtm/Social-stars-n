"use client";

import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
  return (
    <main className="jo-blog jo-inner-section">
      <div className="container">
        <div className="row">
          {/* Blog Posts */}
          <div className="col-lg-8">
            <article className="jo-blog-card jo-inner-blog-card">
              <Image
                src="/assets/img/blog/blog-img-1.png"
                alt="Blog 1"
                width={800}
                height={400}
                className="jo-blog-card__img"
              />
              <div className="jo-blog-card__body">
                <h2 className="jo-blog-card__title">
                  <Link href="/blog-details">Your Blog Title</Link>
                </h2>
                <p className="jo-blog-card__text">
                  This is a sample blog content in Next.js JSX format.
                </p>
              </div>
            </article>
          </div>

          {/* Sidebar */}
          <div className="col-lg-4">
            <aside className="jo-sidebar">
              <div className="jo-sidebar-card">
                <h3 className="jo-sidebar-card__title">Recent Posts</h3>
                <ul>
                  <li>
                    <Link href="/blog-details">Sample Recent Post 1</Link>
                  </li>
                  <li>
                    <Link href="/blog-details">Sample Recent Post 2</Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
