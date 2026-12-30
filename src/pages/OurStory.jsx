import { Link } from "react-router";
import { motion } from "motion/react";
import {
  BookOpen,
  Heart,
  Sparkles,
  ArrowRight
} from "lucide-react";
import "../styles/information.css";

export default function OurStory() {
  return (
    <main className="info-page">
      <section className="info-hero story-hero-new">
        <div className="info-container">
          <motion.div
            className="info-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="info-eyebrow">
              OUR BEGINNING
            </span>

            <h1>
              Setiap Cerita
              <span>Memiliki Awal.</span>
            </h1>

            <p>
              Inilah perjalanan di balik lahirnya
              Napoleon Book Store.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="info-section">
        <div className="info-container info-two-column">

          <img
            src="/images/account/membaca buku.jpg"
            alt="Seorang anak sedang membaca buku"
            className="info-photo"
          />

          <div className="info-copy">
            <span className="info-label">THE BEGINNING</span>

            <h2>
              Berawal dari
              <span> Keinginan Sederhana</span>
            </h2>

            <p>
              Semuanya berawal dari keinginan sederhana
              seorang anak yang memiliki rasa ingin tahu
              dan kecintaan terhadap buku.
            </p>

            <p>
              Ia ingin membaca dan mengenal banyak hal
              melalui buku. Namun, tidak semua tempat
              memiliki fasilitas perpustakaan yang mudah
              dijangkau.
            </p>

            <p>
              Dari pengalaman tersebut, muncul sebuah
              pemikiran: bagaimana jika lebih banyak orang
              dapat menemukan buku yang mereka inginkan
              dengan lebih mudah?
            </p>
          </div>

        </div>
      </section>

      <section className="info-section info-soft-section">
        <div className="info-container story-content">

          <div className="story-symbol">
            <BookOpen size={32} />
          </div>

          <span className="info-label">A DREAM BECOMES AN IDEA</span>

          <h2>
            Dari Sebuah Keinginan
            <span> Menjadi Sebuah Tujuan</span>
          </h2>

          <p>
            Keinginan untuk menghadirkan akses terhadap
            buku menjadi inspirasi lahirnya Napoleon
            Book Store. Sebuah tempat yang diharapkan
            dapat mempertemukan pembaca dengan berbagai
            bacaan yang bermanfaat.
          </p>

          <p>
            Kami ingin menjadikan buku sebagai teman
            dalam belajar, mencari inspirasi, dan
            mengembangkan diri.
          </p>

        </div>
      </section>

      <section className="info-cta">
        <div className="info-container">

          <span className="info-eyebrow">
            OUR JOURNEY CONTINUES
          </span>

          <h2>
            Satu Buku Dapat Membuka Banyak Kemungkinan.
          </h2>

          <p>
            Mari menjadi bagian dari perjalanan
            membaca bersama kami.
          </p>

          <Link to="/books" className="info-button light-button">
            Temukan Buku <ArrowRight size={17} />
          </Link>

        </div>
      </section>

    </main>
  );
}
