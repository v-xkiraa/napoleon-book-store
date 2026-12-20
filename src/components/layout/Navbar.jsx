import { useState } from "react";
import { NavLink, Link } from "react-router";
import {
  FaHeart,
  FaShoppingBag,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-navbar">
        {/* TOP NAVBAR */}
        <div className="navbar-top">
          <div className="navbar-container">
            {/* LOGO */}
            <Link to="/" className="navbar-logo">
              <span className="logo-icon">N</span>

              <span className="logo-text">
                Napoleon
                <small>BOOK STORE</small>
              </span>
            </Link>

            {/* SEARCH */}
            <form
              className="navbar-search"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="search"
                placeholder="Cari judul buku, penulis, atau ISBN..."
                aria-label="Cari buku"
              />

              <button type="submit" aria-label="Cari">
                <FaSearch />
              </button>
            </form>

            {/* ACTIONS */}
            <div className="navbar-actions">
              <Link to="/wishlist" className="action-item">
                <FaHeart />
                <span>Favorit</span>
              </Link>

              <Link to="/cart" className="action-item cart-action">
                <span className="cart-icon-wrapper">
                  <FaShoppingBag />
                  <span className="cart-count">0</span>
                </span>
                <span>Keranjang</span>
              </Link>

              <button
                type="button"
                className="action-item account-action"
                aria-label="Akun"
              >
                <FaUser />
                <span>Akun</span>
              </button>

              {/* MOBILE MENU BUTTON */}
              <button
                type="button"
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                aria-expanded={menuOpen}
                aria-controls="primary-navigation"
              >
                {menuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM NAVIGATION */}
        <nav
          id="primary-navigation"
          className={`navbar-bottom ${menuOpen ? "menu-open" : ""}`}
        >
          <div className="navbar-container">
            <div className="navbar-links">
              <NavLink to="/" end className={getNavClass} onClick={closeMenu}>
                Beranda
              </NavLink>

              <NavLink to="/books" className={getNavClass} onClick={closeMenu}>
                Semua Buku
              </NavLink>

              <NavLink
                to="/categories"
                className={getNavClass}
                onClick={closeMenu}
              >
                Kategori
              </NavLink>

              <NavLink
                to="/bundles"
                className={getNavClass}
                onClick={closeMenu}
              >
                Paket Buku
              </NavLink>

              <NavLink
                to="/best-sellers"
                className={getNavClass}
                onClick={closeMenu}
              >
                Terlaris
              </NavLink>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
