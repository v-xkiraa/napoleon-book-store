import { useState } from "react";
import { NavLink, Link } from "react-router";
import {
  FaHeart,
  FaShoppingBag,
  FaUser,
  FaSearch,
  FaBars,
  FaTimes,
  FaChevronDown,
  FaChevronUp,
  FaTh,
} from "react-icons/fa";

import { categories } from "../../data/categories";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);

  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  const closeMenu = () => {
    setMenuOpen(false);
    setCategoryOpen(false);
  };

  const toggleCategory = () => {
    setCategoryOpen((prev) => !prev);
  };

  return (
    <header className="site-navbar">
      {/* TOP NAVBAR */}
      <div className="navbar-top">
        <div className="navbar-container">
          {/* LOGO */}
          <Link to="/" className="navbar-logo" onClick={closeMenu}>
            <span className="logo-icon">N</span>

            <span className="logo-text">
              Napoleon
              <small>BOOK STORE</small>
            </span>
          </Link>

          {/* SEARCH */}
          <form className="navbar-search" onSubmit={(e) => e.preventDefault()}>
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
            <Link to="/favorite" className="action-item" onClick={closeMenu}>
              <FaHeart />
              <span>Favorit</span>
            </Link>

            <Link
              to="/cart"
              className="action-item cart-action"
              onClick={closeMenu}
            >
              <span className="cart-icon-wrapper">
                <FaShoppingBag />
                <span className="cart-count">0</span>
              </span>
              <span>Keranjang</span>
            </Link>

            <Link
              to="/account"
              className="action-item account-action"
              onClick={closeMenu}
            >
              <FaUser />
              <span>Akun</span>
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              className="menu-toggle"
              onClick={() => {
                setMenuOpen((prev) => !prev);
                setCategoryOpen(false);
              }}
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

            {/* CATEGORY DROPDOWN */}
            <div className="nav-dropdown">
              <button
                type="button"
                className={`nav-link category-trigger ${
                  categoryOpen ? "active" : ""
                }`}
                onClick={toggleCategory}
                aria-expanded={categoryOpen}
                aria-controls="category-dropdown"
              >
                Kategori
                {categoryOpen ? <FaChevronUp /> : <FaChevronDown />}
              </button>

              {categoryOpen && (
                <div id="category-dropdown" className="category-dropdown">
                  <Link
                    to="/categories"
                    className="category-dropdown-item view-all-category"
                    onClick={closeMenu}
                  >
                    <FaTh />
                    <span>Lihat Semua Kategori</span>
                  </Link>

                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <NavLink
                        key={category.id}
                        to={`/categories?category=${category.slug}`}
                        className="category-dropdown-item"
                        onClick={closeMenu}
                      >
                        <Icon />
                        <span>{category.title}</span>
                      </NavLink>
                    );
                  })}
                </div>
              )}
            </div>

            <NavLink to="/bundles" className={getNavClass} onClick={closeMenu}>
              Paket Buku
            </NavLink>

            <NavLink
              to="/promo"
              className={({ isActive }) =>
                `nav-link promo-link ${isActive ? "active" : ""}`
              }
              onClick={closeMenu}
            >
              Promo
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
