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
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              N
            </motion.span>

            <motion.span
              className="logo-text"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              Napoleon
              <small>BOOK STORE</small>
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default IntroAnimation;
