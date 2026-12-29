import { Link } from "react-router";
import { FaHeart, FaRegHeart } from "react-icons/fa6";

import { useShop } from "../../hooks/useShop";
import { getCategoryTitle } from "../../utils/shop";
import BookPrice from "./BookPrice";

function RecommendationCard({ book }) {
  const { addToCart, isInWishlist, toggleWishlist } = useShop();
  const isSaved = isInWishlist(book.id);

  return (
    <article className="recommendation-card">
      <Link to={`/books/${book.id}`} className="recommendation-cover">
        <img src={book.cover} alt={`Sampul buku ${book.title}`} loading="lazy" />
      </Link>

      <button
        type="button"
        className={`recommendation-heart ${isSaved ? "saved" : ""}`}
        onClick={() => toggleWishlist(book.id)}
        aria-pressed={isSaved}
        aria-label={`Simpan ${book.title} ke wishlist`}
      >
        {isSaved ? <FaHeart /> : <FaRegHeart />}
      </button>

      <div className="recommendation-body">
        <span className="shop-category">{getCategoryTitle(book.category)}</span>
        <h3>
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p>{book.author}</p>
        <BookPrice book={book} />
        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={() => addToCart(book.id)}
        >
          Tambah ke Keranjang
        </button>
      </div>
    </article>
  );
}

export default RecommendationCard;
