import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import {
  FaStar,
  FaRegStar,
  FaRegHeart,
  FaHeart,
  FaCartPlus,
  FaArrowLeft,
  FaBookOpen,
  FaCheckCircle,
  FaShareAlt,
  FaShieldAlt,
  FaTruck,
  FaUndo,
  FaQuoteLeft,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { books } from "../data/books";

const formatPrice = (value) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);

const CATEGORY_LABELS = {
  fiction: "Fiksi",
  nonfiction: "Nonfiksi",
  business: "Bisnis",
  technology: "Teknologi",
  "self-development": "Pengembangan Diri",
  history: "Sejarah",
  science: "Sains",
  psychology: "Psikologi",
};

function BookDetail() {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("synopsis");
  const [hoverRating, setHoverRating] = useState(0);
  const [reviews, setReviews] = useState([
    {
      id: "seed-1",
      name: "Nadia Putri",
      rating: 5,
      date: "2 hari lalu",
      comment: "Alurnya kuat, cetakannya rapi, dan sangat layak dikoleksi.",
    },
    {
      id: "seed-2",
      name: "Raka Pratama",
      rating: 4,
      date: "1 minggu lalu",
      comment: "Isi bukunya membuka wawasan baru dan enak dibaca di waktu santai.",
    },
  ]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: "",
      rating: 5,
      comment: "",
    },
  });

  const selectedRating = watch("rating");

  const book = useMemo(
    () => books.find((item) => String(item.id) === String(id)),
    [id]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setQty(1);
    setActiveTab("synopsis");
    setHoverRating(0);
  }, [id]);

  const discount =
    book && book.originalPrice > book.price
      ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
      : 0;

  const relatedBooks = useMemo(() => {
    if (!book) return [];
    const sameCategory = books.filter(
      (item) => String(item.id) !== String(book.id) && item.category === book.category
    );
    const others = books.filter(
      (item) => String(item.id) !== String(book.id) && item.category !== book.category
    );
    return [...sameCategory, ...others].slice(0, 12);
  }, [book]);

  if (!book) {
    return (
      <main className="container py-5" style={{ marginTop: "7.5rem" }}>
        <Toaster position="top-right" />
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-5 border rounded-4 bg-white shadow-sm"
        >
          <h1 className="fw-bold mb-2">Buku Tidak Ditemukan</h1>
          <p className="text-secondary mb-4">
            ID buku <code>{id}</code> tidak ada di katalog.
          </p>
          <Link to="/books" className="btn btn-primary px-4 py-2 fw-semibold rounded-pill">
            Kembali ke Daftar Buku
          </Link>
        </motion.div>
      </main>
    );
  }

  const categoryLabel = CATEGORY_LABELS[book.category] || book.category || "Umum";
  const subtotal = book.price * qty;

  const handleAddToCart = () => {
    toast.success(`${qty}x "${book.title}" ditambahkan (${formatPrice(subtotal)})`, {
      style: { borderRadius: "12px" },
    });
  };

  const handleToggleWishlist = () => {
    const next = !isWishlisted;
    setIsWishlisted(next);
    if (next) {
      toast.success(`"${book.title}" disimpan ke wishlist.`);
    } else {
      toast(`"${book.title}" dihapus dari wishlist.`);
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link detail buku berhasil disalin!");
    } catch {
      toast.error("Gagal menyalin link.");
    }
  };

  const onSubmitReview = (data) => {
    const newReview = {
      id: `${Date.now()}`,
      name: data.name.trim(),
      rating: Number(data.rating),
      date: "Baru saja",
      comment: data.comment.trim(),
    };
    setReviews((prev) => [newReview, ...prev]);
    toast.success(`Terima kasih, ${data.name.trim()}! Ulasanmu berhasil ditambahkan.`);
    reset({ name: "", rating: 5, comment: "" });
    setActiveTab("reviews");
  };

  return (
    <main style={{ marginTop: "6.2rem", backgroundColor: "#f8fafc" }}>
      <Toaster position="top-right" />

      {/* HERO BANNER DENGAN BACKDROP BLUR DARI COVER */}
      <section className="position-relative overflow-hidden border-bottom">
        <div
          style={{
            position: "absolute",
            inset: "-24px",
            backgroundImage: `url(${book.cover})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(32px) brightness(0.45)",
            transform: "scale(1.08)",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.82) 100%)",
            zIndex: 1,
          }}
        />

        <div className="container position-relative py-4 py-lg-5" style={{ zIndex: 2 }}>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
            <Link
              to="/books"
              className="btn btn-light btn-sm d-inline-flex align-items-center gap-2 rounded-pill px-3 fw-semibold"
            >
              <FaArrowLeft /> Kembali ke Katalog
            </Link>
            <span className="text-white-50 small">
              Beranda / {categoryLabel} / <strong className="text-white">{book.title}</strong>
            </span>
          </div>

          <div className="row g-4 g-lg-5 align-items-center">
            {/* Cover 3D Feel */}
            <div className="col-md-5 col-lg-3 text-center">
              <motion.div
                key={book.id}
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                whileHover={{ y: -6, rotateZ: -1 }}
                transition={{ duration: 0.35 }}
                className="position-relative d-inline-block rounded-4 overflow-hidden shadow-lg"
                style={{ maxWidth: "280px", width: "100%" }}
              >
                <img
                  src={book.cover}
                  alt={`Cover buku ${book.title}`}
                  className="w-100 d-block"
                  style={{ aspectRatio: "3 / 4", objectFit: "cover" }}
                />
                {discount > 0 && (
                  <span className="position-absolute top-0 end-0 m-3 badge bg-danger fs-6 rounded-pill px-3 py-2 shadow">
                    -{discount}%
                  </span>
                )}
              </motion.div>
            </div>

            {/* Info Utama di Hero */}
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="col-md-7 col-lg-9 text-white"
            >
              <div className="d-flex flex-wrap gap-2 mb-3">
                <span className="badge bg-white text-dark px-3 py-2 rounded-pill d-inline-flex align-items-center gap-1">
                  <FaBookOpen /> {categoryLabel}
                </span>
                {book.isBestSeller && (
                  <span className="badge bg-warning text-dark px-3 py-2 rounded-pill fw-semibold">
                    ★ Best Seller
                  </span>
                )}
                {book.isNewArrival && (
                  <span className="badge bg-info text-dark px-3 py-2 rounded-pill fw-semibold">
                    Baru Rilis
                  </span>
                )}
              </div>

              <h1 className="fw-bold display-5 mb-2">{book.title}</h1>
              <p className="fs-4 text-white-50 mb-3">
                Oleh <strong className="text-white">{book.author}</strong>
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                <span className="badge bg-dark bg-opacity-50 border border-light border-opacity-25 px-3 py-2 fs-6 rounded-pill d-inline-flex align-items-center gap-2">
                  <FaStar className="text-warning" /> {book.rating} / 5
                </span>
                <span className="text-white-50">
                  {book.totalReviews + reviews.length - 2} ulasan pembaca
                </span>
                <span className="text-success-emphasis bg-success-subtle px-3 py-1 rounded-pill small fw-semibold d-inline-flex align-items-center gap-1">
                  <FaCheckCircle /> Stok Tersedia
                </span>
              </div>

              <p className="text-white-50 fs-5 mb-0" style={{ maxWidth: "680px" }}>
                <FaQuoteLeft className="me-2 opacity-75" />
                {book.description.length > 150
                  ? `${book.description.slice(0, 150)}...`
                  : book.description}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KONTEN UTAMA: TABS KIRI + STICKY PURCHASE CARD KANAN */}
      <section className="container py-5">
        <div className="row g-4 g-lg-5 align-items-start">
          {/* Kolom Kiri: Sinopsis, Spesifikasi, Ulasan */}
          <div className="col-lg-8">
            <div className="bg-white border rounded-4 p-4 p-lg-5 shadow-sm mb-4">
              <div className="d-flex flex-wrap gap-2 border-bottom pb-3 mb-4">
                {[
                  { key: "synopsis", label: "Sinopsis" },
                  { key: "specs", label: "Spesifikasi" },
                  { key: "reviews", label: `Ulasan (${reviews.length})` },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`btn rounded-pill px-4 fw-semibold ${
                      activeTab === tab.key
                        ? "btn-primary shadow-sm"
                        : "btn-light text-secondary"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "synopsis" && (
                  <motion.div
                    key="synopsis"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="h4 fw-bold mb-3">Tentang Buku Ini</h2>
                    <p className="text-secondary fs-4 lh-lg mb-0">
                      {book.description}
                    </p>
                  </motion.div>
                )}

                {activeTab === "specs" && (
                  <motion.div
                    key="specs"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h2 className="h4 fw-bold mb-3">Spesifikasi Lengkap</h2>
                    <div className="row g-3 fs-5">
                      {[
                        { label: "ID Buku", value: `#${book.id}` },
                        { label: "Kategori", value: categoryLabel },
                        { label: "Penulis", value: book.author },
                        { label: "Rating", value: `${book.rating} / 5.0` },
                        {
                          label: "Status",
                          value: book.isBestSeller
                            ? "Best Seller"
                            : book.isNewArrival
                            ? "New Arrival"
                            : "Reguler",
                        },
                        { label: "Bahasa", value: "Indonesia" },
                      ].map((spec) => (
                        <div className="col-sm-6" key={spec.label}>
                          <div className="p-3 rounded-3 bg-light border h-100">
                            <span className="text-muted small d-block">{spec.label}</span>
                            <strong className="text-dark">{spec.value}</strong>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === "reviews" && (
                  <motion.div
                    key="reviews"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="d-flex flex-column gap-3"
                  >
                    {reviews.map((rev) => (
                      <div key={rev.id} className="border rounded-4 p-3 p-md-4 bg-light">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <div>
                            <strong className="text-dark d-block">{rev.name}</strong>
                            <span className="text-muted small">{rev.date}</span>
                          </div>
                          <span className="text-warning d-inline-flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) =>
                              i < rev.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                            )}
                          </span>
                        </div>
                        <p className="mb-0 text-secondary fs-5">{rev.comment}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Form Ulasan Interaktif (react-hook-form) */}
            <div className="bg-white border rounded-4 p-4 p-lg-5 shadow-sm">
              <h2 className="h4 fw-bold mb-1">Tulis Ulasan Pembaca</h2>
              <p className="text-secondary mb-4">
                Sudah baca buku ini? Bagikan penilaianmu untuk pembaca lain.
              </p>

              <form onSubmit={handleSubmit(onSubmitReview)} noValidate className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-semibold">Nama</label>
                  <input
                    type="text"
                    className={`form-control form-control-lg ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Contoh: Cesli"
                    {...register("name", { required: "Nama wajib diisi" })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-semibold d-block">Rating</label>
                  <div className="d-flex align-items-center gap-2 pt-2">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || selectedRating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setValue("rating", star)}
                          className="btn btn-link p-0 fs-3 border-0 shadow-none"
                          style={{ color: active ? "#f59e0b" : "#cbd5e1" }}
                        >
                          {active ? <FaStar /> : <FaRegStar />}
                        </button>
                      );
                    })}
                    <span className="ms-2 text-secondary fw-semibold">
                      {selectedRating}/5
                    </span>
                  </div>
                </div>

                <div className="col-12">
                  <label className="form-label fw-semibold">Komentar</label>
                  <textarea
                    rows="3"
                    className={`form-control ${errors.comment ? "is-invalid" : ""}`}
                    placeholder="Ceritakan bagian paling menarik dari buku ini..."
                    {...register("comment", {
                      required: "Komentar wajib diisi",
                      minLength: { value: 8, message: "Minimal 8 karakter" },
                    })}
                  />
                  {errors.comment && (
                    <div className="invalid-feedback">{errors.comment.message}</div>
                  )}
                </div>

                <div className="col-12">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-dark btn-lg fw-semibold px-4 rounded-pill"
                  >
                    Kirim Ulasan
                  </motion.button>
                </div>
              </form>
            </div>
          </div>

          {/* Kolom Kanan: Sticky Purchase Panel */}
          <div className="col-lg-4">
            <div
              className="bg-white border rounded-4 p-4 shadow-sm position-sticky"
              style={{ top: "7.5rem" }}
            >
              <p className="text-muted small mb-1">Harga Spesial</p>
              <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="fs-2 fw-bold text-primary">
                  {formatPrice(book.price)}
                </span>
                {discount > 0 && (
                  <span className="text-muted text-decoration-line-through">
                    {formatPrice(book.originalPrice)}
                  </span>
                )}
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-semibold text-secondary">Jumlah</span>
                <div className="input-group" style={{ width: "128px" }}>
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <input
                    type="text"
                    readOnly
                    value={qty}
                    className="form-control text-center fw-semibold bg-white"
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center border-top border-bottom py-3 mb-4">
                <span className="text-secondary">Subtotal</span>
                <strong className="fs-5 text-dark">{formatPrice(subtotal)}</strong>
              </div>

              <div className="d-grid gap-2 mb-4">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={handleAddToCart}
                  className="btn btn-primary btn-lg fw-semibold rounded-pill d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <FaCartPlus /> Tambah ke Keranjang
                </motion.button>

                <div className="d-flex gap-2">
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={handleToggleWishlist}
                    className={`btn flex-grow-1 rounded-pill d-inline-flex align-items-center justify-content-center gap-2 ${
                      isWishlisted ? "btn-danger" : "btn-outline-danger"
                    }`}
                  >
                    {isWishlisted ? <FaHeart /> : <FaRegHeart />}
                    {isWishlisted ? "Tersimpan" : "Wishlist"}
                  </motion.button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="btn btn-outline-secondary rounded-pill px-3"
                    title="Salin link"
                  >
                    <FaShareAlt />
                  </button>
                </div>
              </div>

              <div className="d-flex flex-column gap-2 text-secondary small">
                <div className="d-flex align-items-center gap-2">
                  <FaShieldAlt className="text-primary" /> 100% Buku Original & Baru
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaTruck className="text-primary" /> Pengiriman Cepat & Packing Aman
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaUndo className="text-primary" /> Garansi Retur 7 Hari
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REKOMENDASI BUKU LAINNYA (SWIPER + AUTOPLAY) */}
      <section className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="fw-bold h4 mb-0">Rekomendasi Buku Lainnya</h2>
            <p className="text-secondary small mb-0">
              Pilihan buku lain yang mungkin cocok dengan seleramu.
            </p>
          </div>
          <Link to="/books" className="btn btn-outline-primary btn-sm rounded-pill px-3 fw-semibold">
            Lihat Semua →
          </Link>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          autoplay={{ delay: 3200, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          spaceBetween={18}
          slidesPerView={1.2}
          breakpoints={{
            576: { slidesPerView: 2.2 },
            768: { slidesPerView: 3 },
            1200: { slidesPerView: 4 },
          }}
          className="pb-4"
        >
          {relatedBooks.map((item) => (
            <SwiperSlide key={item.id}>
              <Link
                to={`/books/${item.id}`}
                className="card h-100 text-decoration-none border rounded-4 overflow-hidden shadow-sm bg-white"
              >
                <div className="position-relative">
                  <img
                    src={item.cover}
                    alt={item.title}
                    className="w-100"
                    style={{ height: "240px", objectFit: "cover" }}
                  />
                  {item.originalPrice > item.price && (
                    <span className="position-absolute top-0 end-0 m-2 badge bg-danger rounded-pill">
                      -{Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}%
                    </span>
                  )}
                </div>
                <div className="card-body d-flex flex-column">
                  <span className="text-muted small">
                    {CATEGORY_LABELS[item.category] || item.category}
                  </span>
                  <h3 className="h6 fw-bold text-dark mt-1 mb-1">{item.title}</h3>
                  <p className="text-secondary small mb-2">{item.author}</p>
                  <div className="mt-auto d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-primary">
                      {formatPrice(item.price)}
                    </span>
                    <span className="small text-warning fw-semibold d-inline-flex align-items-center gap-1">
                      <FaStar /> {item.rating}
                    </span>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </main>
  );
}

export default BookDetail;