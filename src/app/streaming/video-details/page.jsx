'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import '@/../public/assets/font/flaticon_jio_-_influencer.css';

// Swiper modules (static import)
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Dynamically import Swiper React components (client-only)
const Swiper = dynamic(() => import('swiper/react').then((mod) => mod.Swiper), { ssr: false });
const SwiperSlide = dynamic(() => import('swiper/react').then((mod) => mod.SwiperSlide), { ssr: false });

// Related videos data
const relatedVideos = [
  {
    id: 1,
    img: '/assets/img/jo-video-1.jpg',
    title: 'Smiley woman pop party studio medium shot',
    info: '@facebook',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  },
  {
    id: 2,
    img: '/assets/img/jo-video-2.jpg',
    title: 'Creative dance moves for social media',
    info: '@instagram',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  },
  {
    id: 3,
    img: '/assets/img/jo-video-3.jpg',
    title: 'Brand awareness through dance trends',
    info: '@youtube',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  },
  {
    id: 4,
    img: '/assets/img/jo-video-1.jpg',
    title: 'Influencer marketing strategies',
    info: '@tiktok',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  },
  {
    id: 5,
    img: '/assets/img/jo-video-2.jpg',
    title: 'Social media content creation tips',
    info: '@twitter',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  },
  {
    id: 6,
    img: '/assets/img/jo-video-3.jpg',
    title: 'Building your personal brand online',
    info: '@linkedin',
    videoUrl: 'https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg',
    link: '/streaming/video-details'
  }
];

export default function VideoDetailsPage() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState('');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Social sharing functionality
  const handleSocialShare = (platform) => {
    const url = window.location.href;
    const title = 'Dance Your Way to Brand Awareness';
    const text = 'Check out this amazing video content!';
    
    let shareUrl = '';
    
    switch (platform) {
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
        break;
      case 'instagram':
        // Instagram doesn't support direct URL sharing, so we'll copy to clipboard
        navigator.clipboard.writeText(url);
        alert('Link copied to clipboard! Share it on Instagram.');
        return;
      case 'youtube':
        shareUrl = `https://www.youtube.com/redirect?q=${encodeURIComponent(url)}`;
        break;
      default:
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
    }
  };

  // Video modal functionality
  const openVideoModal = (videoUrl) => {
    setCurrentVideoUrl(videoUrl);
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
    setCurrentVideoUrl('');
  };

  // Slider navigation functions
  const goToNextSlide = () => {
    const maxIndex = Math.ceil(relatedVideos.length / 2) - 1;
    setCurrentSlideIndex((prevIndex) => 
      prevIndex < maxIndex ? prevIndex + 1 : 0
    );
  };

  const goToPrevSlide = () => {
    const maxIndex = Math.ceil(relatedVideos.length / 2) - 1;
    setCurrentSlideIndex((prevIndex) => 
      prevIndex > 0 ? prevIndex - 1 : maxIndex
    );
  };

  // Get current slide videos (2 videos per slide)
  const getCurrentSlideVideos = () => {
    const startIndex = currentSlideIndex * 2;
    return relatedVideos.slice(startIndex, startIndex + 2);
  };

  // Initialize FS Lightbox when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // FS Lightbox will be initialized by the script
      const initFSLightbox = () => {
        if (window.fsLightboxInstances) {
          window.fsLightboxInstances.forEach(instance => {
            instance.open();
          });
        }
      };
      
      // Small delay to ensure scripts are loaded
      setTimeout(initFSLightbox, 100);
    }
  }, []);

  return (
    <>
      <main>
        {/* BREADCRUMB SECTION START */}
        <section className="jo-breadcrumb">
          <div className="container">
            <h1 className="jo-page-title jo-section-title">Dance Your Way to Brand Awareness</h1>
            <ul className="jo-breadcrumb-nav">
              <li><Link href="/">Home</Link></li>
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

        {/* VIDEO DETAILS SECTION START */}
        <div className="jo-inner-page-container">
          <div className="jo-video-details-wrapper">
            {/* video cover */}
            <div className="jo-video-details-cover">
              <Image 
                src="/assets/img/video-details-img.jpg" 
                alt="Video details Image" 
                width={1200} 
                height={600}
                className="w-full h-auto"
              />
              <div className="video-btn">
                <a 
                  href="https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg" 
                  data-fslightbox
                  onClick={(e) => {
                    e.preventDefault();
                    openVideoModal('https://youtu.be/vc3WCrgYpF0?si=W2iFDfdDYsh6spKg');
                  }}
                >
                  <i className="flaticon-play"></i>
                </a>
                <span>Watch Now</span>
              </div>
            </div>

            {/* txt heading */}
            <div className="jo-video-details-txt">
              <div className="jo-video-details-txt-heading">
                <div className="left">
                  <div className="jo-service-details__tag">
                    <span className="icon"><i className="flaticon-price-tag"></i></span> 
                    <span className="txt">brand awareness</span>
                  </div>
                  <h2>Dance Your Way to Brand Awareness</h2>
                </div>
                <div className="right">
                  <div className="jo-video-details-shares">
                    <span>Share Now</span>
                    <div className="share-options">
                      <a href="#" onClick={(e) => { e.preventDefault(); handleSocialShare('facebook'); }}>
                        <i className="flaticon-facebook-1"></i>
                      </a>
                      <a href="#" onClick={(e) => { e.preventDefault(); handleSocialShare('twitter'); }}>
                        <i className="flaticon-twitter"></i>
                      </a>
                      <a href="#" onClick={(e) => { e.preventDefault(); handleSocialShare('instagram'); }}>
                        <i className="flaticon-social-media"></i>
                      </a>
                      <a href="#" onClick={(e) => { e.preventDefault(); handleSocialShare('youtube'); }}>
                        <i className="flaticon-youtube-1"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <p>
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Contrary to popular belief
                <br />
                <br />
                Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.
              </p>

              <h2>Dance Your Way to Brand Awareness</h2>
              <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.</p>

              <ul>
                <li>Technology Support Allows Erie non-profit to Serve.</li>
                <li>Web design done Delightful Visualization</li>
                <li>Software Makes Your Profit Double if You Scale Properly.</li>
              </ul>

              <blockquote>
                <Image src="/assets/img/quotation-icon.svg" alt="quotation-icon" width={40} height={40} />
                <span>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure</span>
              </blockquote>

              <h2>Why do we use it?</h2>
              <p>
                There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text.
                <br />
                <br />
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Contrary to popular belief
                <br />
                <br />
                Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.
              </p>
            </div>

            {/* cta */}
            <div className="jo-video-details-cta">
              <h3 className="mb-0">Looking to Hire Influencers?</h3>
              <Link href="/contact" className="jo-btn">
                <i className="flaticon-add-plus-button"></i> Contact With Me
              </Link>
            </div>
          </div>
        </div>
        {/* VIDEO DETAILS SECTION END */}

        {/* RELATED VIDEO SECTION START */}
        <section className="jo-inner-main-content jo-service-details-related-services" style={{ backgroundColor: '#fdf2f8' }}>
          <div className="jo-container">
            {/* heading */}
            <div className="heading flex justify-between items-center mb-8">
              <h2 className="jo-section-title text-2xl font-bold text-black">My Related Podcast</h2>
              <div className="jo-related-videos-slider-nav flex gap-2">
                <button 
                  className="prev w-8 h-8 flex items-center justify-center bg-gray-300 hover:bg-gray-400 rounded-full transition"
                  onClick={goToPrevSlide}
                >
                  <i className="flaticon-left-arrow text-gray-600"></i>
                </button>
                <button 
                  className="next w-8 h-8 flex items-center justify-center bg-gray-300 hover:bg-gray-400 rounded-full transition"
                  onClick={goToNextSlide}
                >
                  <i className="flaticon-right-arrow text-gray-600"></i>
                </button>
              </div>
            </div>

            {/* podcast cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {getCurrentSlideVideos().map((video) => (
                <div key={video.id} className="podcast-card">
                  <div className="jo-video-card jo-inner-video-card">
                    <Image 
                      src={video.img} 
                      alt="Video Thumbnail" 
                      className="jo-video-card__img w-full h-80 object-cover rounded-lg"
                      width={502}
                      height={400}
                    />
                    <div className="jo-video-card__txt">
                      <div className="bottom">
                        <a 
                          href={video.videoUrl} 
                          data-fslightbox="videos" 
                          className="jo-video-card__btn"
                          onClick={(e) => {
                            e.preventDefault();
                            openVideoModal(video.videoUrl);
                          }}
                        >
                          <i className="flaticon-play"></i>
                        </a>
                        <h5 className="mb-0">
                          <Link href={video.link} className="jo-video-card__title">
                            {video.title}
                          </Link>
                        </h5>
                        <div className="tt-video__infos jo-video-card__infos">
                          <span>{video.info}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        {/* RELATED VIDEO SECTION END */}
      </main>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50" onClick={closeVideoModal}>
          <div className="relative w-full max-w-4xl mx-4">
            <button 
              className="absolute -top-10 right-0 text-white text-2xl hover:text-gray-300"
              onClick={closeVideoModal}
            >
              ×
            </button>
            <div className="relative w-full h-0 pb-[56.25%]">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={currentVideoUrl.replace('watch?v=', 'embed/')}
                title="Video Player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER SECTION START */}
      <footer className="jo-footer">
        <div className="jo-container">
          {/* footer top */}
          <div className="jo-footer-top">
            <div className="row gx-4 gy-sm-5 gy-4 align-items-center">
              <div className="col-lg-3 col-6 col-xxs-12">
                <Link href="/">
                  <Image src="/assets/img/logo-white.svg" alt="logo" className="logo" width={120} height={40} />
                </Link>
              </div>
              <div className="col-lg-6 order-lg-1 order-2">
                {/* nwsltr */}
                <form action="#" className="jo-footer-top__nwsltr">
                  <input type="email" name="jo-nwsltr-email" id="jo-nwsltr-email" placeholder="Email Address" />
                  <button className="jo-btn" type="submit">Get Newsletter</button>
                </form>
              </div>
              {/* socials */}
              <div className="col-lg-3 col-6 col-xxs-12 order-lg-2 order-1">
                <div className="tt-footer-top__socials jo-footer-top__socials justify-content-start justify-content-sm-end">
                  <a href="#"><i className="flaticon-facebook-1"></i></a>
                  <a href="#"><i className="flaticon-twitter"></i></a>
                  <a href="#"><i className="flaticon-social-media"></i></a>
                  <a href="#"><i className="flaticon-youtube-1"></i></a>
                </div>
              </div>
            </div>
          </div>

          {/* footer middle */}
          <div className="jo-footer-middle">
            <div className="row g-4">
              <div className="col-xl-4 col-md-6">
                <div className="jo-footer-widget jo-footer-contact">
                  <h5 className="jo-footer-widget__title">Get in Touch</h5>
                  <a href="mailto:contact.me@gmail.com">contact.me@gmail.com</a>
                </div>
              </div>

              <div className="col-xl-4 col-md-6">
                <div className="jo-footer-widget jo-footer-links">
                  <h5 className="jo-footer-widget__title">Browse Categories</h5>
                  <div className="links">
                    <a href="#">Music</a>
                    <a href="#">Sports</a>
                    <a href="#">Gaming</a>
                    <a href="#">Fashion</a>
                    <a href="#">Art</a>
                    <a href="#">Photography</a>
                  </div>
                </div>
              </div>

              <div className="col-xl-4 col-md-6">
                <div className="jo-footer-widget jo-footer-gallery">
                  <h5 className="jo-footer-widget__title">Instagram feed</h5>
                  <div className="imgs flex-wrap">
                    <Image src="/assets/img/footer-img-1.jpg" alt="Footer Image" width={100} height={100} />
                    <Image src="/assets/img/footer-img-2.jpg" alt="Footer Image" width={100} height={100} />
                    <Image src="/assets/img/footer-img-3.jpg" alt="Footer Image" width={100} height={100} />
                    <Image src="/assets/img/footer-img-4.jpg" alt="Footer Image" width={100} height={100} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* footer bottom */}
          <div className="tt-footer-bottom text-center">
            <p className="mb-0">Copyright ©2024 Developed by&nbsp;Influtics</p>
          </div>
        </div>
      </footer>
      {/* FOOTER SECTION END */}

      {/* libraries JS */}
      <Script src="/assets/vendor/bootstrap/bootstrap.bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/swiper/swiper-bundle.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/splide/splide.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/splide/splide-extension-auto-scroll.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/slim-select/slimselect.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/plyr/plyr.polyfilled.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/no-ui-slider/nouislider.min.js" strategy="afterInteractive" />
      <Script src="/assets/vendor/fs-lightbox/fslightbox.js" strategy="afterInteractive" />

      {/* custom js */}
      <Script src="/assets/js/main.js" strategy="afterInteractive" />
      <Script src="/assets/js/accordion.js" strategy="afterInteractive" />
    </>
  );
}
