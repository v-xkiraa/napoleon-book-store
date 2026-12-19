import { NavLink, Link } from "react-router";
import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
  FaPhoneAlt,
} from "react-icons/fa";

function Navbar() {
  const getNavClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="site-header">
      <div className="announcement-bar">
        <div className="announcement-content">
          <span>
            <FaPhoneAlt /> Customer Service: 08XX-XXXX-XXXX
          </span>
          <p>Find Your Next Favorite Book with Napoleon!</p>
        </div>
      </div>

      <div className="navbar">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <span className="logo-icon">N</span>
            <span>
              Napoleon
              <small>BOOK STORE</small>
            </span>
          </Link>

          <nav className="navbar-links">
            <NavLink to="/" end className={getNavClass}>
              Home
            </NavLink>

            <NavLink to="/books" className={getNavClass}>
              Books
            </NavLink>

            <NavLink to="/categories" className={getNavClass}>
              Categories
            </NavLink>

            <NavLink to="/bundles" className={getNavClass}>
              Bundles
            </NavLink>

            <NavLink to="/best-sellers" className={getNavClass}>
              Best Sellers
            </NavLink>
          </nav>

          <div className="navbar-actions">
            <button className="search-button" aria-label="Search">
              <FaSearch />
            </button>

            <Link to="/wishlist" className="action-icon" aria-label="Wishlist">
              <FaHeart />
            </Link>

            <Link
              to="/cart"
              className="action-icon cart-icon"
              aria-label="Cart"
            >
              <FaShoppingCart />
              <span className="cart-count">0</span>
            </Link>

            <button className="account-button" aria-label="Account">
              <FaUser />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
