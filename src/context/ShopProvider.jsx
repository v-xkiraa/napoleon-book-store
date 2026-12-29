import toast, { Toaster } from "react-hot-toast";

import { MAX_QUANTITY, paymentOptions, shippingOptions } from "../data/shop";
import { useLocalStorage } from "../hooks/useLocalStorage";
import {
  createOrderNumber,
  findBook,
  getPaymentDeadline,
  getShippingEstimate,
} from "../utils/shop";
import { ShopContext } from "./ShopContext";

const limitQuantity = (quantity) =>
  Math.min(Math.max(Math.trunc(quantity), 1), MAX_QUANTITY);

const toArray = (value) => (Array.isArray(value) ? value : []);

// Buang data tersimpan yang bukunya sudah tidak ada di katalog
const cleanCart = (value) =>
  toArray(value)
    .filter((item) => findBook(item?.id) && Number(item.quantity) > 0)
    .map((item) => ({ id: item.id, quantity: limitQuantity(item.quantity) }));

const cleanWishlist = (value) => toArray(value).filter((id) => findBook(id));

function showUndoToast(message, onUndo) {
  toast(
    (currentToast) => (
      <span className="shop-toast">
        {message}
        <button
          type="button"
          onClick={() => {
            onUndo();
            toast.dismiss(currentToast.id);
          }}
        >
          Urungkan
        </button>
      </span>
    ),
    { duration: 5000 },
  );
}

function ShopProvider({ children }) {
  // Bentuk cart: [{ id: 6, quantity: 2 }], wishlist: [6, 7]
  const [cart, setCart] = useLocalStorage("napoleon-cart", cleanCart);
  const [wishlist, setWishlist] = useLocalStorage(
    "napoleon-wishlist",
    cleanWishlist,
  );
  const [orders, setOrders] = useLocalStorage("napoleon-orders", toArray);

  const cartItems = cart.map((item) => {
    const book = findBook(item.id);
    return { ...item, book, total: book.price * item.quantity };
  });
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((sum, item) => sum + item.total, 0);

  const mergeIntoCart = (newItems) => {
    setCart((current) => {
      const next = [...current];

      newItems.forEach(({ id, quantity }) => {
        const index = next.findIndex((item) => item.id === id);

        if (index === -1) {
          next.push({ id, quantity: limitQuantity(quantity) });
        } else {
          next[index] = {
            id,
            quantity: limitQuantity(next[index].quantity + quantity),
          };
        }
      });

      return next;
    });
  };

  const addToCart = (bookId, quantity = 1) => {
    const book = findBook(bookId);
    if (!book) return;

    const inCart = cart.find((item) => item.id === bookId)?.quantity ?? 0;

    if (inCart + quantity > MAX_QUANTITY) {
      toast.error(`Maksimal ${MAX_QUANTITY} buku untuk setiap judul.`);
      return;
    }

    mergeIntoCart([{ id: bookId, quantity }]);
    toast.success(`${book.title} ditambahkan ke keranjang.`);
  };

  const updateQuantity = (bookId, quantity) => {
    setCart((current) =>
      current.map((item) =>
        item.id === bookId
          ? { ...item, quantity: limitQuantity(quantity) }
          : item,
      ),
    );
  };

  const removeFromCart = (bookId) => {
    const index = cart.findIndex((item) => item.id === bookId);
    if (index === -1) return;

    const removedItem = cart[index];
    setCart((current) => current.filter((item) => item.id !== bookId));

    showUndoToast(`${findBook(bookId).title} dihapus dari keranjang.`, () =>
      setCart((current) =>
        current.some((item) => item.id === bookId)
          ? current
          : current.toSpliced(index, 0, removedItem),
      ),
    );
  };

  const isInWishlist = (bookId) => wishlist.includes(bookId);

  const toggleWishlist = (bookId) => {
    const book = findBook(bookId);
    if (!book) return;

    const index = wishlist.indexOf(bookId);

    if (index === -1) {
      setWishlist((current) => [...current, bookId]);
      toast.success(`${book.title} disimpan ke wishlist.`);
      return;
    }

    setWishlist((current) => current.filter((id) => id !== bookId));
    showUndoToast(`${book.title} dihapus dari wishlist.`, () =>
      setWishlist((current) =>
        current.includes(bookId) ? current : current.toSpliced(index, 0, bookId),
      ),
    );
  };

  const addWishlistToCart = () => {
    const newIds = wishlist.filter(
      (id) => !cart.some((item) => item.id === id),
    );

    if (newIds.length === 0) {
      toast("Semua buku di wishlist sudah ada di keranjang.");
      return;
    }

    mergeIntoCart(newIds.map((id) => ({ id, quantity: 1 })));
    toast.success(`${newIds.length} buku ditambahkan ke keranjang.`);
  };

  // Simpan salinan judul dan harga agar pesanan lama tidak ikut berubah
  const placeOrder = ({ shippingId, paymentId, ...recipient }) => {
    const shipping = shippingOptions.find((item) => item.id === shippingId);
    const payment = paymentOptions.find((item) => item.id === paymentId);
    const now = new Date();

    const order = {
      number: createOrderNumber(now),
      createdAt: now.getTime(),
      deadline: getPaymentDeadline(now.getTime(), payment.hours),
      paidAt: null,
      items: cartItems.map(({ id, quantity, total, book }) => ({
        id,
        quantity,
        total,
        title: book.title,
        author: book.author,
        cover: book.cover,
        price: book.price,
      })),
      recipient,
      shippingId,
      shippingName: shipping.name,
      shippingEstimate: getShippingEstimate(shipping, recipient.province),
      paymentId,
      subtotal: cartSubtotal,
      shippingCost: shipping.cost,
      total: cartSubtotal + shipping.cost,
    };

    setOrders((current) => [order, ...current]);
    setCart([]);

    return order;
  };

  const payOrder = (orderNumber) => {
    setOrders((current) =>
      current.map((order) =>
        order.number === orderNumber && Date.now() < order.deadline
          ? { ...order, paidAt: order.paidAt ?? Date.now() }
          : order,
      ),
    );
  };

  const reorder = (order) => {
    mergeIntoCart(order.items.filter((item) => findBook(item.id)));
  };

  const shop = {
    cartItems,
    cartCount,
    cartSubtotal,
    wishlist,
    orders,
    addToCart,
    updateQuantity,
    removeFromCart,
    isInWishlist,
    toggleWishlist,
    addWishlistToCart,
    placeOrder,
    payOrder,
    reorder,
  };

  return (
    <ShopContext value={shop}>
      {children}
      <Toaster position="bottom-right" />
    </ShopContext>
  );
}

export default ShopProvider;
