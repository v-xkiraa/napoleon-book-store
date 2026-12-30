import { useEffect } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";

import CheckoutSteps from "./CheckoutSteps";
import "../../styles/shop.css";

function ShopPage({ title, description, parent, step, children }) {
  useEffect(() => {
    const previousTitle = document.title;

    document.title = `${title} | Napoleon Book Store`;
    window.scrollTo(0, 0);

    return () => {
      document.title = previousTitle;
    };
  }, [title]);

  return (
    <motion.div
      className="shop-page container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
    >
      <nav className="shop-breadcrumb" aria-label="Breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link to="/">Beranda</Link>
          </li>
          {parent && (
            <li className="breadcrumb-item">
              <Link to={parent.to}>{parent.label}</Link>
            </li>
          )}
          <li className="breadcrumb-item active" aria-current="page">
            {title}
          </li>
        </ol>
      </nav>

      <header className="shop-heading">
        <div>
          <h1>{title}</h1>
          {description && <p>{description}</p>}
        </div>
        {step && <CheckoutSteps current={step} />}
      </header>

      {children}
    </motion.div>
  );
}

export default ShopPage;
