import { Link } from "react-router";
import { books } from "../../data/books";
import BookCard from "./BookCard";

function NewArrivalSection() {
  const newArrivalBooks = books.filter((book) => book.isNewArrival);

  return (
    <section className="new-arrival-section">
      <div className="container">
        {/* Section Heading */}
        <div className="new-arrival-heading">
          <div>
            <span className="new-arrival-label">KOLEKSI TERBARU</span>
            <h2>Buku Terbaru</h2>
            <p>
              Jangan lewatkan koleksi buku terbaru untuk menambah wawasan dan
              menemukan inspirasi baru.
            </p>
          </div>

          <Link to="/books?sort=newest" className="new-arrival-view-all">
            Lihat Semua <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Book List */}
        <div className="row g-4">
          {newArrivalBooks.slice(0, 4).map((book) => (
            <div className="col-6 col-md-4 col-lg-3" key={book.id}>
              <BookCard book={book} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default NewArrivalSection;
