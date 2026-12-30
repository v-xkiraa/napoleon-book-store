import { Link } from "react-router";
import { books } from "../../data/books";
import { FaBookOpen, FaArrowRight, FaCartShopping } from "react-icons/fa6";

function BundleCard({ bundle }) {
  const bundleBooks = bundle.bookIds
    .map((id) => books.find((book) => book.id === id))
    .filter(Boolean);

  const originalPrice = bundleBooks.reduce(
    (total, book) => total + book.originalPrice,
    0,
  );

  const savings = originalPrice - bundle.price;

  const formatPrice = (price) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <article className="bundle-card">
      <div className="bundle-card-covers">
        {bundleBooks.slice(0, 4).map((book) => (
          <div className="bundle-card-cover" key={book.id}>
            <img src={book.cover} alt={book.title} />
          </div>
        ))}

        {bundleBooks.length > 4 && (
          <div className="bundle-card-cover-more">
            +{bundleBooks.length - 4}
          </div>
        )}
      </div>

      <div className="bundle-card-content">
        <span className="bundle-card-category">{bundle.category}</span>

        <h3>{bundle.title}</h3>

        <p className="bundle-card-description">{bundle.description}</p>

        <div className="bundle-card-book-count">
          <FaBookOpen />
          <span>{bundleBooks.length} buku dalam paket</span>
        </div>

        <div className="bundle-card-pricing">
          <span className="bundle-card-original-price">
            {formatPrice(originalPrice)}
          </span>

          <strong className="bundle-card-price">
            {formatPrice(bundle.price)}
          </strong>

          {savings > 0 && (
            <span className="bundle-card-savings">
              Hemat {formatPrice(savings)}
            </span>
          )}
        </div>

        <div className="bundle-card-actions">
          <Link to={`/bundles/${bundle.slug}`} className="bundle-card-button">
            Lihat Detail
            <FaArrowRight />
          </Link>

          <button
            type="button"
            className="bundle-card-cart-button"
            aria-label="Tambah ke keranjang"
            title="Tambah ke keranjang"
          >
            <FaCartShopping />
          </button>
        </div>
      </div>
    </article>
  );
}

export default BundleCard;
