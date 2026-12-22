import { Link } from "react-router";

import {
  FaBookOpen,
  FaBrain,
  FaChartLine,
  FaGraduationCap,
} from "react-icons/fa6";

import CategoryCard from "./CategoryCard";

function CategorySection() {
  const categories = [
    {
      slug: "fiction",
      icon: FaBookOpen,
      title: "Fiksi",
      description: "Jelajahi cerita menarik dan dunia imajinasi.",
    },
    {
      slug: "self-development",
      icon: FaBrain,
      title: "Pengembangan Diri",
      description: "Temukan inspirasi untuk terus berkembang.",
    },
    {
      slug: "business",
      icon: FaChartLine,
      title: "Bisnis & Keuangan",
      description: "Perluas wawasan tentang bisnis dan finansial.",
    },
    {
      slug: "education",
      icon: FaGraduationCap,
      title: "Pendidikan",
      description: "Dukung proses belajar dengan bacaan berkualitas.",
    },
  ];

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
          {categories.map((category) => (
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
