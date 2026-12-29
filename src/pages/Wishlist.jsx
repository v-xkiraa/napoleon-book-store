import { FaCartPlus, FaHeart } from "react-icons/fa6";

import EmptyState from "../components/shop/EmptyState";
import RecommendationSection from "../components/shop/RecommendationSection";
import ShopList from "../components/shop/ShopList";
import ShopPage from "../components/shop/ShopPage";
import WishlistItem from "../components/shop/WishlistItem";
import { useShop } from "../hooks/useShop";
import { findBook } from "../utils/shop";

function Wishlist() {
  const { wishlist, addToCart, addWishlistToCart, toggleWishlist } = useShop();

  return (
    <ShopPage
      title="Wishlist Saya"
      description="Simpan buku yang ingin kamu baca nanti."
    >
      {wishlist.length === 0 ? (
        <EmptyState
          icon={FaHeart}
          title="Wishlist-mu masih kosong"
          description="Ketuk ikon hati pada buku yang menarik agar mudah ditemukan lagi."
          to="/books"
          action="Jelajahi Buku"
        />
      ) : (
        <>
          <div className="shop-toolbar">
            <strong>{wishlist.length} buku tersimpan</strong>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={addWishlistToCart}
            >
              <FaCartPlus /> Tambah Semua ke Keranjang
            </button>
          </div>

          <ShopList
            label="Buku di wishlist"
            items={wishlist.map(findBook)}
            renderItem={(book) => (
              <WishlistItem
                book={book}
                onAddToCart={() => addToCart(book.id)}
                onRemove={() => toggleWishlist(book.id)}
              />
            )}
          />
        </>
      )}

      <RecommendationSection />
    </ShopPage>
  );
}

export default Wishlist;
