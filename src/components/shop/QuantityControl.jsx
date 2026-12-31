import { FaMinus, FaPlus } from "react-icons/fa6";
import { MAX_QUANTITY } from "../../data/shop";

function QuantityControl({ quantity, label, onChange }) {
  return (
    <div className="quantity-control" role="group" aria-label={`Jumlah ${label}`}>
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        aria-label="Kurangi jumlah"
      >
        <FaMinus />
      </button>
      <output aria-live="polite">{quantity}</output>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        aria-label="Tambah jumlah"
      >
        <FaPlus />
      </button>
    </div>
  );
}

export default QuantityControl;
