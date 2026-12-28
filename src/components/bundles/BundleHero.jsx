import { motion, useReducedMotion } from "motion/react";
import { books } from "../../data/books";
import { FaBookOpen, FaTags } from "react-icons/fa6";

const featuredBookIds = [6, 11, 1, 26, 36];

const featuredBooks = featuredBookIds
  .map((id) => books.find((book) => book.id === id))
  .filter(Boolean);

const bookAnimations = [
  { rotate: -12, delay: 0, duration: 4.8 },
  { rotate: 8, delay: 0.2, duration: 5.2 },
  { rotate: 12, delay: 0.4, duration: 4.5 },
  { rotate: -7, delay: 0.3, duration: 5.5 },
  { rotate: -10, delay: 0.5, duration: 4.9 },
];

function BundleHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bundle-hero">
      <div className="container">
        <div className="row align-items-center">
          {/* Hero Content */}
          <div className="col-lg-6">
            <div className="bundle-hero-content">
              <span className="bundle-hero-label">
                KOLEKSI PAKET BUKU PILIHAN
              </span>

              <h1>
                Lebih Banyak Buku.
                <br />
                Lebih Banyak Wawasan.
                <br />
                <span>Lebih Hemat.</span>
              </h1>

              <p>
                Temukan berbagai buku pilihan dalam satu paket. Perluas wawasan,
                nikmati cerita baru, dan dapatkan lebih banyak bacaan dengan
                harga yang lebih hemat.
              </p>

              <div className="bundle-hero-features">
                <div className="bundle-hero-feature">
                  <FaBookOpen />
                  <span>Koleksi Buku Pilihan</span>
                </div>

                <div className="bundle-hero-feature">
                  <FaTags />
                  <span>Harga Paket Lebih Hemat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Books */}
          <div className="col-lg-6">
            <div className="bundle-hero-visual">
              <div className="floating-books">
                {featuredBooks.map((book, index) => {
                  const animation = bookAnimations[index];

                  return (
                    <motion.div
                      className={`floating-book floating-book-${index + 1}`}
                      key={book.id}
                      initial={{
                        opacity: 0,
                        y: shouldReduceMotion ? 0 : 30,
                        scale: 0.9,
                      }}
                      animate={{
                        opacity: 1,
                        y: shouldReduceMotion ? 0 : [0, -13, 0],
                        scale: 1,
                      }}
                      transition={{
                        opacity: {
                          duration: 0.7,
                          delay: animation.delay,
                        },
                        scale: {
                          duration: 0.7,
                          delay: animation.delay,
                        },
                        y: shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: animation.duration,
                              delay: animation.delay,
                              repeat: Infinity,
                              ease: "easeInOut",
                            },
                      }}
                      style={{
                        rotate: animation.rotate,
                      }}
                    >
                      <img src={book.cover} alt={book.title} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BundleHero;
