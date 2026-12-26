import { Link } from "react-router";
import { categories } from "../../data/categories";
import CategoryCard from "./CategoryCard";

function CategorySection() {
  const featuredCategories = categories.filter((category) =>
    ["fiction", "self-development", "business-finance", "technology"].includes(
      category.slug,
    ),
  );

  return (
    <section className="category-section">
      <div className="container">
        <div className="category-heading">
          <div>
            <span className="category-label">JELAJAHI KOLEKSI</span>

            <h2>Temukan Buku Sesuai Minatmu</h2>

            <p>
              Berbagai kategori buku tersedia untuk menemani perjalanan belajar
              dan menemukan inspirasi baru.
            </p>
          </div>

          <Link to="/categories" className="category-view-all">
            Lihat Semua Kategori →
          </Link>
        </div>

        <div className="row g-4">
          {featuredCategories.map((category) => (
            <div className="col-12 col-sm-6 col-lg-3" key={category.slug}>
              <CategoryCard category={category} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategorySection;
