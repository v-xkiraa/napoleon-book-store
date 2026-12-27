import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

function IntroAnimation() {
  const [showIntro, setShowIntro] = useState(() => {
    return !sessionStorage.getItem("napoleon-intro-shown");
  });

  useEffect(() => {
    if (!showIntro) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("napoleon-intro-shown", "true");
      setShowIntro(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [showIntro]);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="intro-content">
            <motion.span
              className="logo-icon"
              initial={{ opacity: 0, scale: 0.7, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              N
            </motion.span>

            <motion.div
              className="intro-brand"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <span className="logo-text">Napoleon</span>
              <span className="intro-subtitle">BOOK STORE</span>
            </motion.div>
          </div>

          <motion.p
            className="intro-tagline"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            Temukan koleksi buku favoritmu!
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default IntroAnimation;
