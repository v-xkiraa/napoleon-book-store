import { Routes, Route } from "react-router";

import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import BookDetail from "./pages/BookDetail";
import Cart from "./pages/Cart";
// import BestSellers from "./pages/BestSellers";
// import NewArrivals from "./pages/NewArrivals";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<AllBooks />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/cart" element={<Cart />} />
        {/* <Route path="/best-sellers" element={<BestSellers />} />
        <Route path="/new-arrivals" element={<NewArrivals />} /> */}
      </Route>
    </Routes>
  );
}

export default App;