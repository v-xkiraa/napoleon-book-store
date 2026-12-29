import { Link } from "react-router";
import { FaTag, FaArrowRight } from "react-icons/fa6";

import { books } from "../../data/books";
import PromoBookCard from "./PromoBookCard";

function PromoBooks() {
  const discountedBooks = books.filter(
    (book) => book.price < book.originalPrice,
  );

  return (
    <section className="promo-books-section py-5">
      <div className="container">
        {/* Section Heading */}
        <div className="promo-books-heading d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <span className="promo-books-label">
              <FaTag />
              PENAWARAN SPESIAL
            </span>

            <h2 className="promo-books-title mt-2 mb-2">Diskon Buku Pilihan</h2>

            <p className="promo-books-description mb-0">
              Temukan bacaan favoritmu dengan harga lebih hemat. Jangan lewatkan
              kesempatan untuk menambah koleksi!
            </p>
          </div>

          <div className="promo-books-count">
            <strong>{discountedBooks.length}</strong>
            <span>Buku sedang diskon</span>
          </div>
        </div>

        {/* Discounted Books Grid */}
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-lg-4">
          {discountedBooks.map((book) => (
            <div className="col" key={book.id}>
              <PromoBookCard book={book} />
            </div>
          ))}
        </div>

        {/* Explore All Books */}
        <div className="text-center mt-5">
          <Link to="/books" className="promo-books-explore">
            Jelajahi Semua Buku
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PromoBooks;
