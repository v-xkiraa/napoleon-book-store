import { Link } from "react-router";
import { FaArrowRight, FaBookOpen } from "react-icons/fa6";

function BundleCard({ bundle, books }) {
  const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <article className="bundle-card">
      <div className="bundle-card-visual">
        <div className="bundle-book-covers">
          {books.map((book, index) => (
            <img
              key={book.id}
              src={book.cover}
              alt={`Cover ${book.title}`}
              className={`bundle-book-cover bundle-book-cover-${index + 1}`}
            />
          ))}
        </div>

        <span className="bundle-book-count">
          <FaBookOpen />
          {books.length} Buku Pilihan
        </span>
      </div>

      <div className="bundle-card-content">
        <span className="bundle-card-label">PAKET BUKU PILIHAN</span>

        <h3>{bundle.title}</h3>

        <p className="bundle-card-description">{bundle.description}</p>

        <div className="bundle-included-books">
          <span>Dalam paket ini:</span>

          <ul>
            {books.map((book) => (
              <li key={book.id}>{book.title}</li>
            ))}
          </ul>
        </div>

        <div className="bundle-card-footer">
          <div className="bundle-price">
            <span>Harga paket</span>
            <strong>{formatPrice(bundle.price)}</strong>
          </div>

          <Link to={`/bundles/${bundle.slug}`} className="bundle-detail-link">
            Lihat Detail
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default BundleCard;
