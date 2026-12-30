import { Link } from "react-router";
import { motion } from "motion/react";
import {
  BookOpen,
  Heart,
  Lightbulb,
  Users,
  ArrowRight
} from "lucide-react";
import "../styles/information.css";

export default function About() {
  const values = [
    {
      icon: BookOpen,
      title: "Cinta Membaca",
      description:
        "Kami percaya bahwa membaca dapat membuka wawasan dan memberikan banyak pengetahuan baru."
    },
    {
      icon: Heart,
      title: "Peduli Pembaca",
      description:
        "Kami ingin membantu setiap pembaca menemukan buku yang sesuai dengan kebutuhan mereka."
    },
    {
      icon: Lightbulb,
      title: "Terus Berkembang",
      description:
        "Kami mendukung proses belajar dan perkembangan melalui berbagai pilihan bacaan."
    }
  ];

  return (
    <main className="info-page">
      <section className="info-hero about-hero-new">
        <div className="info-container">
          <motion.div
            className="info-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="info-eyebrow">
              GET TO KNOW US
            </span>

            <h1>
              Mengenal Lebih Dekat
              <span>Napoleon Book Store</span>
            </h1>

            <p>
              Lebih dari sekadar toko buku, kami ingin menjadi
              bagian dari perjalanan belajar dan berkembang
              melalui setiap halaman yang dibaca.
            </p>

            <Link to="/our-story" className="info-button">
              Cerita Kami <ArrowRight size={17} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="info-section">
        <div className="info-container info-two-column">

          <motion.img
            src="/images/account/toko napoleon.jpg"
            alt="Ilustrasi Napoleon Book Store"
            className="info-photo"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          />

          <div className="info-copy">
            <span className="info-label">ABOUT NAPOLEON</span>

            <h2>
              Tempat Menemukan
              <span> Inspirasi Melalui Buku</span>
            </h2>

            <p>
              Napoleon Book Store hadir sebagai ruang bagi
              siapa saja yang ingin menemukan pengalaman
              membaca yang menyenangkan.
            </p>

            <p>
              Kami percaya bahwa setiap buku memiliki cerita,
              setiap cerita membawa pengetahuan, dan setiap
              pengetahuan dapat membuka kemungkinan baru.
            </p>

            <Link to="/our-story" className="info-text-link">
              Pelajari cerita kami →
            </Link>
          </div>

        </div>
      </section>

      <section className="info-section info-soft-section">
        <div className="info-container">

          <div className="info-section-heading">
            <span className="info-label">WHAT WE BELIEVE</span>
            <h2>Nilai yang Kami Bawa</h2>
            <p>
              Hal-hal yang menjadi dasar perjalanan
              Napoleon Book Store.
            </p>
          </div>

          <div className="info-card-grid">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  className="info-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  <div className="info-card-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </motion.article>
              );
            })}
          </div>

        </div>
      </section>

      <section className="info-cta">
        <div className="info-container">
          <span className="info-eyebrow">READ • LEARN • GROW</span>
          <h2>Satu Buku, Banyak Kemungkinan.</h2>
          <p>
            Temukan bacaan berikutnya dan mulai perjalanan
            baru bersama Napoleon Book Store.
          </p>

          <Link to="/books" className="info-button light-button">
            Jelajahi Buku <ArrowRight size={17} />
          </Link>
        </div>
      </section>

    </main>
  );
}
