import { useRef, useState } from "react";
import { Link } from "react-router";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import { books } from "../../data/books";
import BookCard from "./BookCard";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

function BestSellerSection() {
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const bestSellerBooks = books.filter((book) => book.isBestSeller).slice(0, 8);

  const updateNavigation = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="bestseller-section">
      <div className="container">
        {/* Section Heading */}
        <div className="bestseller-heading">
          <div>
            <span className="bestseller-label">PILIHAN FAVORIT</span>
            <h2>Buku Terlaris</h2>
            <p>Temukan buku-buku yang paling disukai oleh para pembaca.</p>
          </div>

          <Link to="/best-sellers" className="bestseller-view-all">
            Lihat Semua <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Book Slider */}
        <div className="bestseller-slider-wrapper">
          <Swiper
            modules={[Pagination]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateNavigation(swiper);
            }}
            onSlideChange={updateNavigation}
            onResize={updateNavigation}
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={2}
            breakpoints={{
              576: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
              992: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            className="bestseller-swiper"
          >
            {bestSellerBooks.map((book) => (
              <SwiperSlide key={book.id}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Previous Button */}
          {!isBeginning && (
            <button
              type="button"
              className="bestseller-nav bestseller-prev"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Buku sebelumnya"
            >
              <FaChevronLeft />
            </button>
          )}

          {/* Next Button */}
          {!isEnd && (
            <button
              type="button"
              className="bestseller-nav bestseller-next"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Buku berikutnya"
            >
              <FaChevronRight />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default BestSellerSection;
