import { Link } from "react-router";
import { books } from "../../data/books";
import { bundles } from "../../data/bundles";
import BundleCard from "./BundleCard";

function BundleSection() {
  return (
    <section className="bundle-section">
      <div className="container">
        <div className="bundle-heading">
          <div>
            <span className="bundle-label">PAKET HEMAT</span>
            <h2>Book Bundles</h2>
            <p>
              Pilihan buku yang dikurasi dalam satu paket untuk menemani
              perjalanan belajar dan pengembangan dirimu.
            </p>
          </div>

          <Link to="/bundles" className="bundle-view-all">
            Lihat Semua
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="row g-4">
          {bundles
            .filter((bundle) => bundle.showOnHome)
            .map((bundle) => {
              const bundleBooks = bundle.bookIds
                .map((bookId) => books.find((book) => book.id === bookId))
                .filter(Boolean);

              return (
                <div className="col-12 col-lg-6" key={bundle.id}>
                  <BundleCard bundle={bundle} books={bundleBooks} />
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}

export default BundleSection;
