import { Link } from "react-router";
import { FaStar, FaCartPlus, FaArrowRight } from "react-icons/fa6";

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
      {/* Book Cover */}
      <div className="promo-book-image">
        <span className="promo-book-discount">Hemat {discount}%</span>

        <Link to={`/books/${id}`} aria-label={`Lihat ${title}`}>
          <img src={cover} alt={`Cover buku ${title}`} loading="lazy" />
        </Link>
      </div>

      {/* Book Information */}
      <div className="promo-book-content">
        <div className="promo-book-info">
          <h3 className="promo-book-title">{title}</h3>
          <p className="promo-book-author">{author}</p>

          <div className="promo-book-rating">
            <FaStar />
            <strong>{rating}</strong>
            <span>({totalReviews} ulasan)</span>
          </div>
        </div>

        {/* Pricing */}
        <div className="promo-book-pricing">
          <div>
            <span className="promo-book-price-label">Harga promo</span>
            <strong className="promo-book-price">{formatPrice(price)}</strong>
          </div>

          <span className="promo-book-original-price">
            {formatPrice(originalPrice)}
          </span>
        </div>

        {/* Actions */}
        <div className="promo-book-actions">
          <Link to={`/books/${id}`} className="promo-book-detail-btn">
            Lihat Buku
            <FaArrowRight />
          </Link>

          <Link
            to="/cart"
            className="promo-book-cart-btn"
            aria-label="Lihat keranjang"
            title="Lihat Keranjang"
          >
            <FaCartPlus />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PromoBookCard;
