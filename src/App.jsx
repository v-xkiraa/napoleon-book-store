import { Navigate, Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";
import ShopProvider from "./context/ShopProvider";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import PaymentMethods from "./pages/PaymentMethods";
import ShippingInformation from "./pages/ShippingInformation";
// import BestSellers from "./pages/BestSellers";
// import NewArrivals from "./pages/NewArrivals";

function App() {
  return (
    <ShopProvider>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<AllBooks />} />
          {/* <Route path="/best-sellers" element={<BestSellers />} />
          <Route path="/new-arrivals" element={<NewArrivals />} /> */}

          <Route path="/wishlist" element={<Wishlist />} />
          <Route
            path="/favorite"
            element={<Navigate to="/wishlist" replace />}
          />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment-methods" element={<PaymentMethods />} />
          <Route
            path="/shipping-information"
            element={<ShippingInformation />}
          />
        </Route>
      </Routes>
    </ShopProvider>
  );
}

export default App;
