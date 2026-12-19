import { Routes, Route } from "react-router";

import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<AllBooks />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  );
}

export default App;
