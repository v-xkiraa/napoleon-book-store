import { Link } from "react-router";
import { FaStar } from "react-icons/fa6";

function BookCard({ book }) {
  const {
    id,
    title,
    author,
    cover,
    price,
    originalPrice,
    rating,
    totalReviews,
    isBestSeller,
    isNewArrival,
  } = book;

  // Format harga menjadi Rupiah
  const formatPrice = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Hitung persentase diskon
  const discount =
    originalPrice > price
      ? Math.round(((originalPrice - price) / originalPrice) * 100)
      : 0;

  return (
    <Link to={`/books/${id}`} className="book-card">
      {/* Book Badges */}
      <div className="book-card-image">
        <div className="book-card-badges">
          {isBestSeller && (
            <span className="book-badge bestseller-badge">Best Seller</span>
          )}

          {isNewArrival && (
            <span className="book-badge new-badge">New Arrival</span>
          )}
        </div>

        {discount > 0 && <span className="book-discount">-{discount}%</span>}

        <img src={cover} alt={`Cover buku ${title}`} />
      </div>

      {/* Book Information */}
      <div className="book-card-content">
        <h3 className="book-title">{title}</h3>

        <p className="book-author">{author}</p>

        <div className="book-rating">
          <FaStar />
          <span>{rating}</span>
          <span className="book-reviews">({totalReviews} ulasan)</span>
        </div>

        <div className="book-price">
          <span className="current-price">{formatPrice(price)}</span>

          {discount > 0 && (
            <span className="original-price">{formatPrice(originalPrice)}</span>
          )}
        </div>

        <div className="book-card-link">
          Lihat Detail <span aria-hidden="true">→</span>
        </div>
      </div>
    </Link>
  );
}

export default BookCard;
