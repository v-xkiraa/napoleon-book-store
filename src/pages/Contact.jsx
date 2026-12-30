
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock
} from "lucide-react";
import "../styles/information.css";

export default function Contact() {

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {
    await new Promise((resolve) => {
      setTimeout(resolve, 500);
    });

    toast.success("Pesan berhasil divalidasi!");

    reset();
  };

  return (
    <main className="info-page">
      <Toaster position="top-center" />
      <section className="info-hero contact-hero-new">
        <div className="info-container">

          <motion.div
            className="info-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="info-eyebrow">
              WE ARE HERE TO HELP
            </span>

            <h1>
              Hubungi
              <span>Napoleon Book Store</span>
            </h1>

            <p>
              Punya pertanyaan atau membutuhkan bantuan?
              Sampaikan pesan melalui formulir berikut.
            </p>

          </motion.div>

        </div>
      </section>

      <section className="info-section">
        <div className="info-container contact-layout">

          {/* Informasi kontak */}
          <div className="contact-information">

            <span className="info-label">
              GET IN TOUCH
            </span>

            <h2>
              Kami Siap
              <span> Membantu Kamu</span>
            </h2>

            <p className="contact-description">
              Jangan ragu untuk menghubungi kami jika
              memiliki pertanyaan mengenai Napoleon
              Book Store.
            </p>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Mail size={21} />
              </div>

              <div>
                <h3>Email</h3>
                <p>support@napoleonbookstore.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Phone size={21} />
              </div>

              <div>
                <h3>Telepon</h3>
                <p>0812-3456-7890</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <MapPin size={21} />
              </div>

              <div>
                <h3>Lokasi</h3>
                <p>Indonesia</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">
                <Clock size={21} />
              </div>

              <div>
                <h3>Jam Layanan</h3>
                <p>24 Jam Ready Bosskyu</p>
              </div>
            </div>

          </div>

          <motion.div
            className="contact-form-card-new"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >

            <h2>Kirim Pesan</h2>

            <p>
              Isi formulir berikut untuk menyampaikan
              pertanyaan atau pesan kamu.
            </p>

            <form onSubmit={handleSubmit(onSubmit)}>

              <label className="contact-field">
                Nama lengkap

                <input
                  type="text"
                  placeholder="Masukkan nama kamu"
                  {...register("name", {
                    required: "Nama wajib diisi."
                  })}
                />

                {errors.name && (
                  <small>{errors.name.message}</small>
                )}
              </label>

              <label className="contact-field">
                Alamat email

                <input
                  type="email"
                  placeholder="nama@email.com"
                  {...register("email", {
                    required: "Email wajib diisi.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Format email tidak valid."
                    }
                  })}
                />

                {errors.email && (
                  <small>{errors.email.message}</small>
                )}
              </label>

              <label className="contact-field">
                Subjek

                <input
                  type="text"
                  placeholder="Topik pesan"
                  {...register("subject", {
                    required: "Subjek wajib diisi."
                  })}
                />

                {errors.subject && (
                  <small>{errors.subject.message}</small>
                )}
              </label>

              <label className="contact-field">
                Pesan

                <textarea
                  rows="5"
                  placeholder="Tuliskan pesan kamu di sini..."
                  {...register("message", {
                    required: "Pesan wajib diisi.",
                    minLength: {
                      value: 10,
                      message: "Pesan minimal 10 karakter."
                    }
                  })}
                />

                {errors.message && (
                  <small>{errors.message.message}</small>
                )}
              </label>

              <button
                type="submit"
                className="info-button contact-submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                <Send size={17} />
              </button>

            </form>

          </motion.div>

        </div>
      </section>

    </main>
  );
}
