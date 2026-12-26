import { useRef, useState } from "react";
import { Link } from "react-router";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { books } from "../../data/books";
import BookCard from "./BookCard";

function NewArrivalSection() {
  const newArrivalBooks = books.filter((book) => book.isNewArrival).slice(0, 8);

  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateNavigation = (swiper) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  return (
    <section className="new-arrival-section">
      <div className="container">
        {/* Section Heading */}
        <div className="new-arrival-heading">
          <div>
            <span className="new-arrival-label">KOLEKSI TERBARU</span>
            <h2>Buku Terbaru</h2>
            <p>
              Jangan lewatkan koleksi buku terbaru untuk menambah wawasan dan
              menemukan inspirasi baru.
            </p>
          </div>

          <Link to="/books?sort=newest" className="new-arrival-view-all">
            Lihat Semua <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Book Slider */}
        <div className="new-arrival-slider-wrapper">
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
            className="new-arrival-swiper"
          >
            {newArrivalBooks.map((book) => (
              <SwiperSlide key={book.id}>
                <BookCard book={book} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          {!isBeginning && (
            <button
              type="button"
              className="new-arrival-nav new-arrival-prev"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Buku sebelumnya"
            >
              <FaChevronLeft />
            </button>
          )}

          {!isEnd && (
            <button
              type="button"
              className="new-arrival-nav new-arrival-next"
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

export default NewArrivalSection;
