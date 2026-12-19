import { Link } from "react-router";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Napoleon<span>.</span>
          </Link>

          <p>
            Your trusted destination to discover, explore, and enjoy your
            favorite books.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/books">All Books</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/bundles">Book Bundles</Link>
          <Link to="/best-sellers">Best Sellers</Link>
        </div>

        <div className="footer-column">
          <h4>Customer Service</h4>
          <Link to="/shipping-information">Shipping Information</Link>
          <Link to="/payment-methods">Payment Methods</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-column footer-contact">
          <h4>Get in Touch</h4>

          <p>
            <FaEnvelope />
            support@napoleonbookstore.com
          </p>

          <p>
            <FaPhoneAlt />
            08XX-XXXX-XXXX
          </p>

          <p>
            <FaMapMarkerAlt />
            Indonesia
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Napoleon Book Store. All rights reserved.</p>

        <p>Made for Book Lovers.</p>
      </div>
    </footer>
  );
}

export default Footer;
