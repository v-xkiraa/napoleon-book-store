import { FaTrashCan } from "react-icons/fa6";

import { formatPrice } from "../../utils/shop";
import BookInfo from "./BookInfo";
import BookPrice from "./BookPrice";
import QuantityControl from "./QuantityControl";

function CartItem({ item, onQuantityChange, onRemove }) {
  const { book, quantity, total } = item;

  return (
    <div className="shop-row cart-row">
      <BookInfo book={book}>
        <BookPrice book={book} />
      </BookInfo>

      <QuantityControl
        quantity={quantity}
        label={book.title}
        onChange={onQuantityChange}
      />

      <strong className="shop-row-total">{formatPrice(total)}</strong>

      <button
        type="button"
        className="shop-remove"
        onClick={onRemove}
        aria-label={`Hapus ${book.title} dari keranjang`}
      >
        <FaTrashCan />
      </button>
    </div>
  );
}

export default CartItem;
