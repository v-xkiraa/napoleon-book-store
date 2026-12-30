import { Link } from "react-router";
import { FaGift, FaArrowRight, FaBookOpen, FaTag } from "react-icons/fa6";

import { bundles } from "../../data/bundles";
import { books } from "../../data/books";
import BundleCard from "../bundles/BundleCard";

function formatPrice(price) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function getBundleBooks(bundle) {
  return bundle.bookIds
    .map((id) => books.find((book) => book.id === id))
    .filter(Boolean);
}

function getBundleSavings(bundle) {
  const bundleBooks = getBundleBooks(bundle);

  const originalPrice = bundleBooks.reduce(
    (total, book) => total + book.originalPrice,
    0,
  );

  return originalPrice - bundle.price;
}

function PromoBundles() {
  // Mengambil bundle yang belum ditampilkan di Home.
  const promoBundles = bundles.filter((bundle) => !bundle.showOnHome);

  // Bundle pertama menjadi penawaran utama.
  const featuredBundle = promoBundles[0];

  // Dua bundle berikutnya menjadi penawaran tambahan.
  const otherBundles = promoBundles.slice(1, 3);

  if (!featuredBundle) return null;

  const featuredBooks = getBundleBooks(featuredBundle);
  const featuredSavings = getBundleSavings(featuredBundle);

  return (
    <section className="promo-bundles-section py-5">
      <div className="container-xxl px-3 px-lg-4">
        {/* SECTION HEADING */}
        <div className="promo-bundles-heading mb-4">
          <div>
            <span className="promo-bundles-label">
              <FaGift />
              PENAWARAN PAKET SPESIAL
            </span>

            <h2 className="promo-bundles-title mt-2 mb-2">
              Lebih Banyak Buku, Lebih Banyak Inspirasi
            </h2>

            <p className="promo-bundles-description mb-0">
              Temukan paket buku pilihan dengan harga lebih hemat. Saatnya
              menambah koleksi bacaan favoritmu!
            </p>
          </div>
        </div>

        {/* FEATURED BUNDLE */}
        <div className="promo-featured-bundle">
          <div className="promo-featured-content">
            <span className="promo-featured-badge">
              <FaTag />
              REKOMENDASI PAKET
            </span>

            <span className="promo-featured-category">
              {featuredBundle.category}
            </span>

            <h3>{featuredBundle.title}</h3>

            <p className="promo-featured-description">
              {featuredBundle.description}
            </p>

            <div className="promo-featured-book-count">
              <FaBookOpen />
              <span>{featuredBooks.length} buku dalam satu paket</span>
            </div>

            <div className="promo-featured-pricing">
              <strong>{formatPrice(featuredBundle.price)}</strong>

              {featuredSavings > 0 && (
                <span>Hemat {formatPrice(featuredSavings)}</span>
              )}
            </div>

            <Link
              to={`/bundles/${featuredBundle.slug}`}
              className="promo-featured-button"
            >
              Lihat Penawaran
              <FaArrowRight />
            </Link>
          </div>

          <div className="promo-featured-visual">
            <div className="promo-featured-decoration"></div>

            <div className="promo-featured-covers">
              {featuredBooks.slice(0, 4).map((book, index) => (
                <div
                  className={`promo-featured-cover promo-featured-cover-${index + 1}`}
                  key={book.id}
                >
                  <img src={book.cover} alt={book.title} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* OTHER PROMO BUNDLES */}
        {otherBundles.length > 0 && (
          <div className="promo-other-bundles">
            <div className="promo-other-heading">
              <div>
                <h3>Penawaran Lainnya</h3>
                <p>Masih ada paket menarik yang bisa kamu pilih.</p>
              </div>

              <Link to="/bundles" className="promo-other-link">
                Semua Paket <FaArrowRight />
              </Link>
            </div>

            <div className="row row-cols-1 row-cols-md-2 g-4">
              {otherBundles.map((bundle) => (
                <div className="col" key={bundle.id}>
                  <BundleCard bundle={bundle} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default PromoBundles;
