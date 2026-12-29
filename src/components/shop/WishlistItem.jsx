import { FaCartPlus, FaTrashCan } from "react-icons/fa6";

import { getCategoryTitle } from "../../utils/shop";
import BookInfo from "./BookInfo";
import BookPrice from "./BookPrice";

function WishlistItem({ book, onAddToCart, onRemove }) {
  return (
    <div className="shop-row wishlist-row">
      <BookInfo book={book}>
        <span className="shop-category">{getCategoryTitle(book.category)}</span>
      </BookInfo>

      <BookPrice book={book} />

      <button
        type="button"
        className="btn btn-outline-primary btn-sm"
        onClick={onAddToCart}
      >
        <FaCartPlus />
        <span>
          <span className="wide-only">Tambah ke </span>Keranjang
        </span>
      </button>

      <button
        type="button"
        className="shop-remove"
        onClick={onRemove}
        aria-label={`Hapus ${book.title} dari wishlist`}
      >
        <FaTrashCan />
      </button>
    </div>
  );
}

export default WishlistItem;
