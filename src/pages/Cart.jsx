import { Link } from "react-router";
import { FaArrowLeft, FaBagShopping } from "react-icons/fa6";

import CartItem from "../components/shop/CartItem";
import EmptyState from "../components/shop/EmptyState";
import RecommendationSection from "../components/shop/RecommendationSection";
import ShopList from "../components/shop/ShopList";
import ShopPage from "../components/shop/ShopPage";
import SummaryRows from "../components/shop/SummaryRows";
import { useShop } from "../hooks/useShop";
import { formatPrice } from "../utils/shop";

function Cart() {
  const { cartItems, cartCount, cartSubtotal, updateQuantity, removeFromCart } =
    useShop();

  return (
    <ShopPage
      title="Keranjang Belanja"
      description="Periksa kembali buku pilihanmu sebelum melanjutkan ke checkout."
      step={1}
    >
      {cartItems.length === 0 ? (
        <EmptyState
          icon={FaBagShopping}
          title="Keranjangmu masih kosong"
          description="Yuk, temukan buku favoritmu dan tambahkan ke keranjang."
          to="/books"
          action="Mulai Belanja"
        />
      ) : (
        <div className="row g-4">
          <section className="col-lg-8">
            <ShopList
              label="Buku di keranjang"
              items={cartItems}
              renderItem={(item) => (
                <CartItem
                  item={item}
                  onQuantityChange={(quantity) =>
                    updateQuantity(item.id, quantity)
                  }
                  onRemove={() => removeFromCart(item.id)}
                />
              )}
            />
            <Link to="/books" className="shop-link mt-3">
              <FaArrowLeft /> Lanjut Belanja
            </Link>
          </section>

          <div className="col-lg-4">
            <aside className="shop-card summary-card">
              <h2>Ringkasan Belanja</h2>
              <SummaryRows
                rows={[
                  { label: "Jumlah Buku", value: cartCount },
                  { label: "Ongkos Kirim", value: "Dihitung saat checkout" },
                ]}
                totalLabel="Subtotal"
                total={formatPrice(cartSubtotal)}
              />
              <Link to="/checkout" className="btn btn-primary w-100">
                Lanjut ke Checkout
              </Link>
              <p className="shop-note">
                Lihat{" "}
                <Link to="/shipping-information">informasi pengiriman</Link> dan{" "}
                <Link to="/payment-methods">metode pembayaran</Link> yang
                tersedia.
              </p>
            </aside>
          </div>
        </div>
      )}

      <RecommendationSection />
    </ShopPage>
  );
}

export default Cart;
