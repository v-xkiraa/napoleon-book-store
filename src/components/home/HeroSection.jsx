import { motion } from "motion/react";
import { Link } from "react-router";
import {
  FaArrowRight,
  FaBookOpen,
  FaStar,
  FaWandMagicSparkles,
} from "react-icons/fa6";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container-xxl px-4">
        <div className="row align-items-center g-4">
          {/* LEFT CONTENT */}
          <div className="col-12 col-lg-6">
            <motion.div
              className="hero-content text-center text-lg-start mx-auto mx-lg-0"
              initial={{ opacity: 0, x: -35 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="hero-badge">
                <FaWandMagicSparkles />
                <span>WELCOME TO NAPOLEON BOOK STORE</span>
              </div>

              <h1>
                Setiap Buku
                <br />
                Membuka <span>Dunia Baru.</span>
              </h1>

              <p className="hero-description">
                Temukan berbagai buku pilihan untuk memperluas wawasan,
                mengembangkan diri, dan menemukan inspirasi baru. Perjalanan
                hebat selalu dimulai dari sebuah halaman.
              </p>

              <div className="hero-actions d-flex flex-wrap justify-content-center justify-content-lg-start gap-3">
                <Link to="/books" className="hero-primary-btn">
                  Jelajahi Buku
                  <FaArrowRight />
                </Link>

                <a href="#hero-highlights" className="hero-secondary-btn">
                  <FaBookOpen />
                  Kenali Koleksi Kami
                </a>
              </div>

              <div
                className="hero-highlights d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start"
                id="hero-highlights"
              >
                <div className="hero-highlight-item">
                  <FaBookOpen />
                  <Link to="/categories">Beragam Pilihan Buku</Link>
                </div>

                <div className="hero-highlight-divider"></div>

                <div className="hero-highlight-item">
                  <FaStar />
                  <Link to="/best-sellers">Temukan Bacaan Favorit</Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="col-12 col-lg-6">
            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="hero-circle hero-circle-back"></div>
              <div className="hero-circle hero-circle-front"></div>

              <div className="hero-decoration hero-decoration-star">
                <FaStar />
              </div>

              <div className="hero-decoration hero-decoration-sparkle">
                <FaWandMagicSparkles />
              </div>

              {/* MAIN BOOK */}
              <motion.div
                className="hero-book hero-book-main"
                animate={{ y: [0, -12, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&auto=format&fit=crop"
                  alt="Koleksi buku pilihan Napoleon"
                />
              </motion.div>

              {/* LEFT BOOK */}
              <motion.div
                className="hero-book hero-book-left"
                animate={{ y: [0, 9, 0], rotate: [-8, -6, -8] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&auto=format&fit=crop"
                  alt="Buku untuk menambah wawasan"
                />
              </motion.div>

              {/* RIGHT BOOK */}
              <motion.div
                className="hero-book hero-book-right"
                animate={{ y: [0, -8, 0], rotate: [8, 10, 8] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&auto=format&fit=crop"
                  alt="Buku inspiratif pilihan"
                />
              </motion.div>

              {/* FLOATING CARD */}
              <motion.div
                className="hero-floating-card"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <div className="hero-floating-icon">
                  <FaBookOpen />
                </div>

                <div>
                  <strong>Find Your Next Read</strong>
                  <span>Start a new journey today!</span>
                </div>
              </motion.div>

              {/* SMALL BADGE */}
              <div className="hero-quality-badge">
                <FaStar />
                <span>Read. Learn. Grow.</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="hero-bottom-shape"></div>
    </section>
  );
}

export default HeroSection;
