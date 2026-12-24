import { Link } from "react-router";
import { books } from "../../data/books";
import BookCard from "./BookCard";

function BestSellerSection() {
  const bestSellerBooks = books.filter((book) => book.isBestSeller);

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

          <Link to="/new-arrivals" className="new-arrival-view-all">
            Lihat Semua <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Book List */}
        <div className="row g-4">
          {bestSellerBooks.slice(0, 4).map((book) => (
            <div className="col-6 col-md-4 col-lg-3" key={book.id}>
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BestSellerSection;
