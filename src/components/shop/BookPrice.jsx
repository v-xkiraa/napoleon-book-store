import { formatPrice } from "../../utils/shop";

function BookPrice({ book }) {
  return (
    <span className="shop-price">
      {formatPrice(book.price)}
      {book.originalPrice > book.price && (
        <del>{formatPrice(book.originalPrice)}</del>
      )}
    </span>
  );
}

export default BookPrice;
