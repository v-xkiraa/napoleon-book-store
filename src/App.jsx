import { Routes, Route } from "react-router";
import MainLayout from "./components/layout/MainLayout";
import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";
import Bundles from "./pages/Bundles";
import Account from "./pages/Account";

// Information Pages
import About from "./pages/About";
import OurStory from "./pages/OurStory";
import Contact from "./pages/Contact";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        {/* Main Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<AllBooks />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/bundles" element={<Bundles />} />

        {/* Account Pages */}
        <Route path="/account" element={<Account />} />
        <Route path="/login" element={<Account />} />
        <Route path="/register" element={<Account />} />
        <Route path="/forgot-password" element={<Account />} />

        {/* Information Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/contact" element={<Contact />} />

      </Route>
    </Routes>
  );
}

export default App;
