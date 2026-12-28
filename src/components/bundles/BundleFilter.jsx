import { categories } from "../../data/categories";
import { FaLayerGroup, FaSortAmountDown } from "react-icons/fa";
import { FaSliders } from "react-icons/fa6";

function BundleFilter({
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  resultCount,
}) {
  return (
    <section className="bundle-filter">
      <div className="bundle-filter-header">
        <div className="bundle-filter-heading">
          <span className="bundle-filter-eyebrow">JELAJAHI KOLEKSI KAMI</span>

          <h2>Temukan Paket Buku Favoritmu</h2>

          <p>
            Pilih kategori dan temukan koleksi buku yang sesuai dengan minatmu.
          </p>
        </div>

        <div className="bundle-filter-sort">
          <label htmlFor="bundle-sort">
            <FaSortAmountDown />
            Urutkan:
          </label>

          <select
            id="bundle-sort"
            value={sortBy}
            onChange={(event) => onSortChange(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="price-low">Harga Terendah</option>
            <option value="price-high">Harga Tertinggi</option>
            <option value="name-asc">Nama A–Z</option>
          </select>
        </div>
      </div>

      <div className="bundle-filter-content">
        <div className="bundle-filter-label">
          <FaSliders />
          <span>Filter Kategori</span>
        </div>

        <div className="bundle-filter-options">
          <button
            type="button"
            className={`bundle-filter-btn ${
              selectedCategory === "All" ? "active" : ""
            }`}
            onClick={() => onCategoryChange("All")}
          >
            <FaLayerGroup />
            <span>Semua Paket</span>
          </button>

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                type="button"
                key={category.id}
                className={`bundle-filter-btn ${
                  selectedCategory === category.title ? "active" : ""
                }`}
                onClick={() => onCategoryChange(category.title)}
              >
                <Icon />
                <span>{category.title}</span>
              </button>
            );
          })}

          <button
            type="button"
            className={`bundle-filter-btn ${
              selectedCategory === "Mixed" ? "active" : ""
            }`}
            onClick={() => onCategoryChange("Mixed")}
          >
            <FaLayerGroup />
            <span>Koleksi Campuran</span>
          </button>
        </div>
      </div>

      <div className="bundle-filter-result">
        <span>
          Menampilkan <strong>{resultCount}</strong> paket buku
        </span>
      </div>
    </section>
  );
}

export default BundleFilter;
