import { useState } from "react";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import { useShop } from "../../hooks/useShop";
import { findBook, getRecommendations } from "../../utils/shop";
import RecommendationCard from "./RecommendationCard";
import SectionHeading from "./SectionHeading";

const breakpoints = {
  576: { slidesPerView: 3 },
  992: { slidesPerView: 4 },
  1200: { slidesPerView: 5 },
};

function RecommendationSection() {
  const { wishlist, cartItems } = useShop();

  // Dihitung sekali agar kartu tidak berpindah saat tombolnya diklik
  const [recommendations] = useState(() => {
    const referenceIds = [...wishlist, ...cartItems.map((item) => item.id)];
    return getRecommendations(referenceIds.map(findBook), referenceIds);
  });

  if (recommendations.length === 0) return null;

  return (
    <section className="shop-section">
      <SectionHeading
        title="Mungkin Kamu Suka"
        description="Rekomendasi buku berdasarkan pilihanmu."
      >
        <Link to="/books" className="shop-link">
          Lihat Semua <FaArrowRight />
        </Link>
      </SectionHeading>

      <Swiper
        modules={[Pagination]}
        pagination={{ clickable: true }}
        spaceBetween={16}
        slidesPerView={2}
        breakpoints={breakpoints}
        className="recommendation-swiper"
      >
        {recommendations.map((book) => (
          <SwiperSlide key={book.id}>
            <RecommendationCard book={book} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default RecommendationSection;
