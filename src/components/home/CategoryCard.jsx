import { Link } from "react-router";

function CategoryCard({ category }) {
  const Icon = category.icon;

  return (
    <Link
      to={`/categories?category=${category.slug}`}
      className="category-card"
    >
      <div className="category-icon">
        <Icon />
      </div>

      <h3>{category.title}</h3>

      <p>{category.description}</p>

      <span className="category-link">
        Jelajahi Kategori
        <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export default CategoryCard;
