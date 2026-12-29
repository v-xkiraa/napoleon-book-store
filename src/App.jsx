import { Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";
// import BestSellers from "./pages/BestSellers";
// import NewArrivals from "./pages/NewArrivals";
import Bundles from "./pages/Bundles";
import Promo from "./pages/Promo";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<AllBooks />} />
        <Route path="/cart" element={<Cart />} />
        {/* <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/new-arrivals" element={<NewArrivals />} /> */}
        <Route path="/bundles" element={<Bundles />} />
        <Route path="/promo" element={<Promo />} />
      </Route>
    </Routes>
  );
}

export default App;
