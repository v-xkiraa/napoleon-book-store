import { Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";
import ShopProvider from "./context/ShopProvider";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";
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

          <Route path="/cart" element={<Cart />} />
        </Route>
      </Routes>
    </ShopProvider>
  );
}

export default App;
