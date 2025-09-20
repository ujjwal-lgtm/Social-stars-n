import "./globals.css";
import Navbar from "./NavBar";
import "bootstrap/dist/css/bootstrap.min.css";

export const metadata = {
  title: "Influtics Influencer Portfolio",
  description: "Portfolio and About Me page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* ✅ Template CSS */}
        <link rel="stylesheet" href="/assets/vendor/bootstrap/bootstrap.min.css" />
        <link rel="stylesheet" href="/assets/vendor/swiper/swiper-bundle.min.css" />
        <link rel="stylesheet" href="/assets/vendor/splide/splide.min.css" />
        <link rel="stylesheet" href="/assets/vendor/slim-select/slimselect.css" />
        <link rel="stylesheet" href="/assets/vendor/plyr/plyr.css" />
        <link rel="stylesheet" href="/assets/vendor/no-ui-slider/nouislider.min.css" />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>
        <Navbar />
        {children}

        {/* ✅ Template JS */}
        <script src="/assets/vendor/bootstrap/bootstrap.bundle.min.js"></script>
        <script src="/assets/vendor/swiper/swiper-bundle.min.js"></script>
        <script src="/assets/vendor/splide/splide.min.js"></script>
        <script src="/assets/vendor/splide/splide-extension-auto-scroll.min.js"></script>
        <script src="/assets/vendor/slim-select/slimselect.min.js"></script>
        <script src="/assets/vendor/plyr/plyr.polyfilled.js"></script>
        <script src="/assets/vendor/no-ui-slider/nouislider.min.js"></script>
        <script src="/assets/vendor/fs-lightbox/fslightbox.js"></script>
        <script src="/assets/js/main.js"></script>
      </body>
    </html>
  );
}
