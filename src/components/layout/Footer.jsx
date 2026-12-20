import { Link } from "react-router";
import {
  FaInstagram,
  FaTiktok,
  FaXTwitter,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Napoleon
          </Link>

          <p>
            Temukan bacaan, perluas wawasan, dan mulai petualangan baru bersama
            buku pilihanmu.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="TikTok">
              <FaTiktok />
            </a>

            <a href="#" aria-label="X">
              <FaXTwitter />
            </a>
          </div>
        </div>

        {/* JELAJAHI */}
        <div className="footer-column">
          <h4>Jelajahi</h4>

          <Link to="/">Beranda</Link>
          <Link to="/books">Semua Buku</Link>
          <Link to="/categories">Kategori</Link>
          <Link to="/bundles">Paket Buku</Link>
          <Link to="/best-sellers">Buku Terlaris</Link>
        </div>

        {/* INFORMASI */}
        <div className="footer-column">
          <h4>Informasi</h4>

          <Link to="/contact">Hubungi Kami</Link>
          <Link to="/about">Tentang Kami</Link>
          <Link to="/our-story">Cerita Kami</Link>
          <Link to="/shipping-information">Informasi Pengiriman</Link>
          <Link to="/payment-methods">Metode Pembayaran</Link>
        </div>

        {/* KONTAK */}

        <div className="footer-column footer-contact">
          <h4>Hubungi Kami</h4>
          <p>
            <FaEnvelope />
            <span>support@napoleonbookstore.com</span>
          </p>
          <p>
            <FaPhone />
            <span>0812-3456-7890</span>
          </p>
          <p>
            <FaLocationDot />
            <span>Indonesia</span>
          </p>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <p>© 2026 Napoleon Book Store. Hak cipta dilindungi.</p>
      </div>
    </footer>
  );
}

export default Footer;
