import { Link } from "react-router";

function BookInfo({ book, children }) {
  return (
    <div className="shop-book">
      <img src={book.cover} alt={`Sampul buku ${book.title}`} />
      <div>
        <Link to={`/books/${book.id}`} className="shop-book-title">
          {book.title}
        </Link>
        <p>{book.author}</p>
        {children}
      </div>
    </div>
  );
}

export default BookInfo;
