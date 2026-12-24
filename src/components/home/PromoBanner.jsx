import { Link } from "react-router";
import { FaGift, FaArrowRight } from "react-icons/fa6";
import { motion } from "motion/react";

function PromoBanner() {
  return (
    <section className="promo-banner-section">
      <div className="container">
        <div className="promo-banner">
          <div className="promo-banner-content">
            <span className="promo-banner-label">PENAWARAN MENARIK</span>

            <h2>
              Lebih Banyak Buku,
              <br />
              Lebih Banyak Inspirasi!
            </h2>

            <p>
              Temukan paket buku pilihan yang telah kami kumpulkan untuk
              menemani perjalanan belajarmu.
            </p>

            <Link to="/bundles" className="promo-banner-button">
              Jelajahi Paket Buku
              <FaArrowRight />
            </Link>
          </div>

          <div className="promo-banner-illustration">
            <motion.div
              className="promo-banner-icon"
              initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -8 }}
              animate={{ y: [0, -12, 0] }}
              transition={{
                opacity: { duration: 0.6 },
                scale: { duration: 0.6 },
                rotate: { duration: 0.6 },
                y: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              whileHover={{ scale: 1.1 }}
            >
              <FaGift />
            </motion.div>

            <span className="promo-decoration promo-decoration-one"></span>
            <span className="promo-decoration promo-decoration-two"></span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
