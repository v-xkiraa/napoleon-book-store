import "../styles/bundles.css";
import { useState } from "react";
import BundleHero from "../components/bundles/BundleHero";
import BundleFilter from "../components/bundles/BundleFilter";
import BundleGrid from "../components/bundles/BundleGrid";
import { bundles } from "../data/bundles";

function Bundles() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const filteredBundles = bundles.filter((bundle) => {
    if (selectedCategory === "All") return true;

    return bundle.category === selectedCategory;
  });

  const sortedBundles = [...filteredBundles].sort((a, b) => {
    if (sortBy === "price-low") {
      return a.price - b.price;
    } else if (sortBy === "price-high") {
      return b.price - a.price;
    } else if (sortBy === "name-asc") {
      return a.title.localeCompare(b.title);
    } else {
      return 0;
    }
  });

  return (
    <>
      <BundleHero />

      <section className="bundles-section">
        <div className="container">
          <BundleFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            resultCount={sortedBundles.length}
          />

          <BundleGrid bundles={sortedBundles} />
        </div>
      </section>
    </>
  );
}

export default Bundles;
