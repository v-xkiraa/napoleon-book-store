import { Link } from "react-router";
import { FaStar, FaArrowRight } from "react-icons/fa6";

function PromoBookCard({ book }) {
  const {
    id,
    title,
    author,
    cover,
    price,
    originalPrice,
    rating,
    totalReviews,
  } = book;

  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);

  const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <article className="promo-book-card h-100">
      <Link to={`/books/${id}`} className="promo-book-card-link">
        {/* Book Cover */}
        <div className="promo-book-image">
          <span className="promo-book-discount">-{discount}%</span>

          <img src={cover} alt={`Cover buku ${title}`} loading="lazy" />
        </div>

        {/* Book Information */}
        <div className="promo-book-content">
          <h3 className="promo-book-title">{title}</h3>

          <p className="promo-book-author">{author}</p>

          <div className="promo-book-rating">
            <FaStar />
            <span>{rating}</span>
            <span className="promo-book-reviews">({totalReviews})</span>
          </div>

          <div className="promo-book-pricing">
            <strong className="promo-book-price">{formatPrice(price)}</strong>

            <span className="promo-book-original-price">
              {formatPrice(originalPrice)}
            </span>
          </div>

          <div className="promo-book-detail">
            Lihat Detail
            <FaArrowRight />
          </div>
        </div>
      </Link>
    </article>
  );
}

export default PromoBookCard;
