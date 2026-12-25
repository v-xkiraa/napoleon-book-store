import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaEnvelope,
  FaPaperPlane,
  FaGift,
  FaStar,
  FaBell,
  FaBookOpen,
} from "react-icons/fa6";

function NewsletterSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = () => {
    setIsSubmitted(true);
    reset();
  };

  const emailRegister = register("email", {
    required: "Alamat email wajib diisi.",
    pattern: {
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Masukkan alamat email yang valid.",
    },
  });

  return (
    <section className="newsletter-section">
      <div className="container">
        <div className="newsletter-wrapper">
          <div className="newsletter-content">
            <span className="newsletter-label">
              <FaEnvelope />
              TETAP TERHUBUNG
            </span>

            <h2>
              Jangan Lewatkan
              <span> Informasi Terbaru!</span>
            </h2>

            <p className="newsletter-description">
              Berlangganan newsletter kami untuk mendapatkan informasi koleksi
              buku terbaru, rekomendasi bacaan, dan promo menarik langsung di
              inbox Anda.
            </p>

            <form
              className="newsletter-form"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              <div className="newsletter-input-group">
                <div className="newsletter-input-wrapper">
                  <FaEnvelope />

                  <input
                    type="email"
                    placeholder="Masukkan alamat email Anda..."
                    aria-label="Alamat email"
                    aria-invalid={Boolean(errors.email)}
                    {...emailRegister}
                    onChange={(event) => {
                      emailRegister.onChange(event);
                      setIsSubmitted(false);
                    }}
                  />
                </div>

                <button type="submit" className="newsletter-button">
                  <FaPaperPlane />
                  Berlangganan
                </button>
              </div>

              {errors.email ? (
                <small className="newsletter-error">
                  {errors.email.message}
                </small>
              ) : isSubmitted ? (
                <small className="newsletter-success">
                  Terima kasih! Email berhasil divalidasi.
                </small>
              ) : null}
            </form>

            <div className="newsletter-benefits">
              <div className="newsletter-benefit">
                <FaGift />
                <span>
                  Promo
                  <br />
                  Eksklusif
                </span>
              </div>

              <div className="newsletter-benefit">
                <FaStar />
                <span>
                  Rekomendasi
                  <br />
                  Buku Terbaik
                </span>
              </div>

              <div className="newsletter-benefit">
                <FaBell />
                <span>
                  Update
                  <br />
                  Koleksi Baru
                </span>
              </div>
            </div>
          </div>

          <div className="newsletter-visual">
            <div className="newsletter-visual-circle"></div>

            <div className="newsletter-paper-plane">
              <FaPaperPlane />
            </div>

            <div className="newsletter-envelope">
              <div className="newsletter-letter">
                <div className="newsletter-brand">
                  <span className="newsletter-brand-logo">N</span>
                  <span>
                    <strong>Napoleon</strong>
                    <small>BOOK STORE</small>
                  </span>
                </div>

                <div className="newsletter-letter-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="newsletter-letter-book">
                  <FaBookOpen />
                </div>
              </div>

              <div className="newsletter-envelope-back"></div>
              <div className="newsletter-envelope-front"></div>
            </div>

            <div className="newsletter-book-stack">
              <div className="newsletter-book newsletter-book-top"></div>
              <div className="newsletter-book newsletter-book-bottom"></div>
            </div>

            <div className="newsletter-decoration newsletter-decoration-one"></div>
            <div className="newsletter-decoration newsletter-decoration-two"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsletterSection;
