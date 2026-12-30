import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import { useSwiper } from "swiper/react";
import { motion } from "motion/react";

import {
  FaChevronLeft,
  FaChevronRight,
  FaTag,
  FaGift,
  FaBookOpen,
} from "react-icons/fa6";

import "swiper/css";
import "swiper/css/pagination";

import "../../styles/promo.css";

// NAVIGATION BUTTONS
function PromoNavigation() {
  const swiper = useSwiper();

  return (
    <div className="promo-navigation">
      <button
        type="button"
        className="promo-nav-button"
        onClick={() => swiper.slidePrev()}
        aria-label="Slide sebelumnya"
      >
        <FaChevronLeft />
      </button>

      <button
        type="button"
        className="promo-nav-button"
        onClick={() => swiper.slideNext()}
        aria-label="Slide berikutnya"
      >
        <FaChevronRight />
      </button>
    </div>
  );
}

// BOOK COVER VISUAL
function PromoBookVisual({ books, label }) {
  return (
    <div className="promo-slide-visual">
      <div className="promo-book-decoration promo-book-decoration-one" />
      <div className="promo-book-decoration promo-book-decoration-two" />

      <div className="promo-book-stack">
        {books.map((book, index) => (
          <div
            className={`promo-book-cover promo-book-cover-${index + 1}`}
            key={book.title}
          >
            <img src={book.cover} alt={book.title} />
          </div>
        ))}
      </div>

      <div className="promo-visual-label">
        <FaBookOpen />
        <span>{label}</span>
      </div>
    </div>
  );
}

function PromoHero() {
  const slides = [
    {
      id: 1,
      type: "PROMO BUKU PILIHAN",
      title: (
        <>
          Buku Favoritmu,
          <br />
          Kini Lebih <span>Terjangkau!</span>
        </>
      ),
      description:
        "Sudah lama mengincar buku favorit? Sekarang waktu yang tepat untuk memilikinya. Nikmati harga spesial dan lengkapi koleksi bacaanmu!",
      icon: <FaTag />,
      label: "Waktunya menambah koleksi buku",
      books: [
        {
          title: "Laut Bercerita",
          cover: "/images/books/laut-bercerita.jpg",
        },
        {
          title: "Laskar Pelangi",
          cover: "/images/books/laskar-pelangi.jpg",
        },
        {
          title: "Atomic Habits",
          cover: "/images/books/atomic-habits.jpg",
        },
      ],
      theme: "books",
    },
    {
      id: 2,
      type: "PROMO PAKET BUKU",
      title: (
        <>
          Satu Paket,
          <br />
          Banyak <span>Inspirasi!</span>
        </>
      ),
      description:
        "Dapatkan beberapa buku pilihan dalam satu paket yang lebih hemat. Temukan kombinasi bacaan menarik untuk menambah wawasan dan mengembangkan diri.",
      icon: <FaGift />,
      label: "Lebih hemat dalam satu paket",
      books: [
        {
          title: "Atomic Habits",
          cover: "/images/books/atomic-habits.jpg",
        },
        {
          title: "Filosofi Teras",
          cover: "/images/books/filosofi-teras.jpg",
        },
        {
          title: "Deep Work",
          cover: "/images/books/deep-work.jpg",
        },
      ],
      theme: "bundles",
    },
    {
      id: 3,
      type: "JELAJAHI KOLEKSI KAMI",
      title: (
        <>
          Temukan Buku,
          <br />
          Buka <span>Dunia Baru!</span>
        </>
      ),
      description:
        "Setiap buku menyimpan cerita dan pengetahuan baru. Temukan bacaan yang sesuai dengan minatmu dan mulai petualangan membaca berikutnya bersama Napoleon.",
      icon: <FaBookOpen />,
      label: "Temukan bacaan favoritmu",
      books: [
        {
          title: "Bumi",
          cover: "/images/books/bumi.jpg",
        },
        {
          title: "The Midnight Library",
          cover: "/images/books/midnight-library.jpg",
        },
        {
          title: "1984",
          cover: "/images/books/1984.jpg",
        },
      ],
      theme: "collection",
    },
  ];

  return (
    <section className="promo-hero-section">
      <div className="container-xxl px-3 px-lg-4">
        <div className="promo-hero-wrapper">
          <Swiper
            modules={[Autoplay, Pagination, A11y]}
            slidesPerView={1}
            loop
            speed={800}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            className="promo-hero-swiper"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className={`promo-slide promo-slide-${slide.theme}`}>
                  <motion.div
                    className="promo-slide-content"
                    initial={{ opacity: 0, x: -45 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                      delay: 0.15,
                    }}
                  >
                    <div className="promo-slide-badge">
                      {slide.icon}
                      <span>{slide.type}</span>
                    </div>

                    <h1>{slide.title}</h1>
                    <p>{slide.description}</p>

                    <div className="promo-slide-bottom">
                      <span className="promo-slide-line" />
                      <span>NAPOLEON BOOK STORE</span>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 45, scale: 0.92 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut",
                      delay: 0.35,
                    }}
                  >
                    <PromoBookVisual books={slide.books} label={slide.label} />
                  </motion.div>
                </div>
              </SwiperSlide>
            ))}

            <PromoNavigation />
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default PromoHero;
