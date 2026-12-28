import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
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
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import "swiper/css";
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

const showNiceToast = (type, title, subtitle) => {
  toast.custom(
    (t) => (
      <div
        className={`d-flex align-items-center gap-3 px-4 py-3 rounded-3 shadow border bg-white ${
          t.visible ? "opacity-100" : "opacity-0"
        }`}
        style={{
          minWidth: "280px",
          maxWidth: "380px",
          borderColor: "var(--border-color)",
          transition: "opacity 0.2s ease",
        }}
      >
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
          style={{
            width: "34px",
            height: "34px",
            backgroundColor:
              type === "error" ? "#fee2e2" : "var(--primary-light, #eef4fb)",
            color: type === "error" ? "#dc2626" : "var(--primary-color, #2463a6)",
          }}
        >
          <FaCheckCircle />
        </span>
        <div className="small">
          <div className="fw-semibold" style={{ color: "var(--text-color)" }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ color: "var(--text-secondary)" }}>{subtitle}</div>
          )}
        </div>
      </div>
    ),
    { duration: 2800 }
  );
};

function BookCoverMotion({ cover, title, discount }) {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, { stiffness: 220, damping: 18 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 220, damping: 18 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(x * 16);
    rotateX.set(-y * 16);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div style={{ perspective: "900px" }} className="d-inline-block w-100">
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: [0, -6, 0],
          scale: 1,
        }}
        transition={{
          opacity: { duration: 0.3 },
          scale: { type: "spring", stiffness: 240, damping: 20 },
          y: { duration: 3.6, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
          transformStyle: "preserve-3d",
          maxWidth: "230px",
          width: "100%",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.97 }}
        className="position-relative d-inline-block rounded-3 overflow-hidden shadow"
      >
        <img
          src={cover}
          alt={`Cover buku ${title}`}
          className="w-100 d-block"
          style={{ aspectRatio: "3 / 4", objectFit: "cover" }}
        />
        {discount > 0 && (
          <span className="position-absolute top-0 end-0 m-2 badge bg-danger rounded-pill px-2 py-1">
            -{discount}%
          </span>
        )}
      </motion.div>
    </div>
  );
}

function BookDetail() {
  const { id } = useParams();

  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);
  const [swiperInstance, setSwiperInstance] = useState(null);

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

  useEffect(() => {
    if (!swiperInstance || !prevEl || !nextEl) return;
    swiperInstance.params.navigation.prevEl = prevEl;
    swiperInstance.params.navigation.nextEl = nextEl;
    swiperInstance.navigation.destroy();
    swiperInstance.navigation.init();
    swiperInstance.navigation.update();
  }, [swiperInstance, prevEl, nextEl]);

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
      <main className="container py-5">
        <Toaster position="top-right" />
        <div className="text-center py-5 border rounded-4 bg-white">
          <h1 className="h3 fw-bold mb-2">Buku Tidak Ditemukan</h1>
          <p className="text-secondary mb-4">
            ID buku <code>{id}</code> tidak ada di katalog.
          </p>
          <Link to="/books" className="btn btn-primary px-4 py-2 fw-semibold">
            Kembali ke Daftar Buku
          </Link>
        </div>
      </main>
    );
  }

  const categoryLabel = CATEGORY_LABELS[book.category] || book.category || "Umum";
  const subtotal = book.price * qty;

  const handleAddToCart = () => {
    showNiceToast(
      "success",
      "Ditambahkan ke keranjang",
      `${qty}x ${book.title} (${formatPrice(subtotal)})`
    );
  };

  const handleToggleWishlist = () => {
    const next = !isWishlisted;
    setIsWishlisted(next);
    showNiceToast(
      "success",
      next ? "Disimpan ke wishlist" : "Dihapus dari wishlist",
      book.title
    );
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showNiceToast("success", "Link disalin", "Tautan detail buku siap dibagikan.");
    } catch {
      showNiceToast("error", "Gagal menyalin link", "Coba salin manual dari address bar.");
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
    showNiceToast(
      "success",
      `Terima kasih, ${data.name.trim()}!`,
      "Ulasanmu berhasil ditambahkan."
    );
    reset({ name: "", rating: 5, comment: "" });
    setActiveTab("reviews");
  };

  return (
    <main style={{ backgroundColor: "var(--background-color, #f8fafc)" }}>
      <Toaster position="top-right" />

      {/* BANNER JUDUL LANGSUNG DI BAWAH NAVBAR */}
      <section className="position-relative overflow-hidden border-bottom">
        <div
          style={{
            position: "absolute",
            inset: "-20px",
            backgroundImage: `url(${book.cover})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(28px) brightness(0.42)",
            transform: "scale(1.06)",
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.85) 100%)",
            zIndex: 1,
          }}
        />

        <div className="container position-relative py-4 py-lg-5" style={{ zIndex: 2 }}>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <Link
              to="/books"
              className="btn btn-light btn-sm d-inline-flex align-items-center gap-2 rounded-3 px-3 fw-semibold"
            >
              <FaArrowLeft /> Kembali ke Katalog
            </Link>
            <span className="text-white-50 small">
              Beranda / {categoryLabel} / <strong className="text-white">{book.title}</strong>
            </span>
          </div>

          <div className="row g-4 align-items-center">
            <div className="col-sm-5 col-md-4 col-lg-3 text-center">
              <BookCoverMotion
                key={book.id}
                cover={book.cover}
                title={book.title}
                discount={discount}
              />
            </div>

            <div className="col-sm-7 col-md-8 col-lg-9 text-white">
              <div className="d-flex flex-wrap gap-2 mb-2">
                <span className="badge bg-white text-dark px-3 py-1 rounded-pill d-inline-flex align-items-center gap-1">
                  <FaBookOpen /> {categoryLabel}
                </span>
                {book.isBestSeller && (
                  <span className="badge bg-warning text-dark px-3 py-1 rounded-pill fw-semibold">
                    Best Seller
                  </span>
                )}
                {book.isNewArrival && (
                  <span className="badge bg-info text-dark px-3 py-1 rounded-pill fw-semibold">
                    New Arrival
                  </span>
                )}
              </div>

              <h1 className="fw-bold mb-1" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)" }}>
                {book.title}
              </h1>
              <p className="fs-6 text-white-50 mb-3">
                Oleh <strong className="text-white">{book.author}</strong>
              </p>

              <div className="d-flex flex-wrap align-items-center gap-3 mb-3 small">
                <span className="badge bg-dark bg-opacity-50 border border-light border-opacity-25 px-3 py-2 rounded-pill d-inline-flex align-items-center gap-1">
                  <FaStar className="text-warning" /> {book.rating} / 5
                </span>
                <span className="text-white-50">
                  {book.totalReviews + reviews.length - 2} ulasan pembaca
                </span>
                <span className="text-success-emphasis bg-success-subtle px-2 py-1 rounded-pill fw-semibold d-inline-flex align-items-center gap-1">
                  <FaCheckCircle /> Stok Tersedia
                </span>
              </div>

              <p className="text-white-50 mb-0 lh-base" style={{ maxWidth: "680px", fontSize: "1rem" }}>
                {book.description.length > 170
                  ? `${book.description.slice(0, 170)}...`
                  : book.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* KONTEN DETAIL & PANEL PEMBELIAN */}
      <section className="container py-4 py-lg-5">
        <div className="row g-4 align-items-start">
          <div className="col-lg-8">
            <div className="bg-white border rounded-4 p-4 mb-4">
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
                    className={`btn btn-sm rounded-3 px-3 py-2 fw-semibold ${
                      activeTab === tab.key ? "btn-primary" : "btn-light text-secondary"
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
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <h2 className="h5 fw-bold mb-2">Tentang Buku Ini</h2>
                    <p className="text-secondary lh-lg mb-0" style={{ fontSize: "1rem" }}>
                      {book.description}
                    </p>
                  </motion.div>
                )}

                {activeTab === "specs" && (
                  <motion.div
                    key="specs"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <h2 className="h5 fw-bold mb-3">Spesifikasi Buku</h2>
                    <div className="row g-3 small">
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
                            <span className="text-muted d-block">{spec.label}</span>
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
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="d-flex flex-column gap-3"
                  >
                    {reviews.map((rev) => (
                      <div key={rev.id} className="border rounded-3 p-3 bg-light">
                        <div className="d-flex justify-content-between align-items-center mb-1">
                          <div>
                            <strong className="text-dark small d-block">{rev.name}</strong>
                            <span className="text-muted" style={{ fontSize: "0.78rem" }}>
                              {rev.date}
                            </span>
                          </div>
                          <span className="text-warning small d-inline-flex gap-1">
                            {Array.from({ length: 5 }).map((_, i) =>
                              i < rev.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                            )}
                          </span>
                        </div>
                        <p className="mb-0 text-secondary small">{rev.comment}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Form Ulasan */}
            <div className="bg-white border rounded-4 p-4">
              <h2 className="h5 fw-bold mb-1">Tulis Ulasan Pembaca</h2>
              <p className="text-secondary small mb-3">
                Bagikan penilaianmu setelah membaca buku ini.
              </p>

              <form onSubmit={handleSubmit(onSubmitReview)} noValidate className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Nama</label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Contoh: Cesli"
                    {...register("name", { required: "Nama wajib diisi" })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">{errors.name.message}</div>
                  )}
                </div>

                <div className="col-md-6">
                  <label className="form-label small fw-semibold d-block">Rating</label>
                  <div className="d-flex align-items-center gap-1 pt-1">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || selectedRating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setValue("rating", star)}
                          className="btn btn-link p-0 fs-5 border-0 shadow-none"
                          style={{ color: active ? "#f59e0b" : "#cbd5e1" }}
                        >
                          {active ? <FaStar /> : <FaRegStar />}
                        </button>
                      );
                    })}
                    <span className="ms-2 text-secondary small fw-semibold">
                      {selectedRating}/5
                    </span>
                  </div>
                </div>

                <div className="col-12">
                  <label className="form-label small fw-semibold">Komentar</label>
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
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary fw-semibold px-4 rounded-3"
                  >
                    Kirim Ulasan
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Panel Pembelian */}
          <div className="col-lg-4">
            <div
              className="bg-white border rounded-4 p-4 position-sticky"
              style={{ top: "6.5rem" }}
            >
              <span className="text-muted small">Harga</span>
              <div className="d-flex align-items-baseline gap-2 mb-3">
                <span className="h4 fw-bold text-primary mb-0">
                  {formatPrice(book.price)}
                </span>
                {discount > 0 && (
                  <span className="small text-muted text-decoration-line-through">
                    {formatPrice(book.originalPrice)}
                  </span>
                )}
              </div>

              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="small fw-semibold text-secondary">Jumlah</span>
                <div className="input-group input-group-sm" style={{ width: "118px" }}>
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

              <div className="d-flex justify-content-between align-items-center border-top border-bottom py-2 mb-3 small">
                <span className="text-secondary">Subtotal</span>
                <strong className="fs-6 text-dark">{formatPrice(subtotal)}</strong>
              </div>

              <div className="d-flex align-items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="btn btn-primary flex-grow-1 fw-semibold rounded-3 d-inline-flex align-items-center justify-content-center gap-2 py-2"
                >
                  <FaCartPlus /> Keranjang
                </button>

                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={`btn rounded-3 d-inline-flex align-items-center justify-content-center ${
                    isWishlisted ? "btn-danger" : "btn-outline-secondary"
                  }`}
                  style={{ width: "42px", height: "40px" }}
                  title="Wishlist"
                  aria-label="Wishlist"
                >
                  {isWishlisted ? <FaHeart /> : <FaRegHeart />}
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="btn btn-outline-secondary rounded-3 d-inline-flex align-items-center justify-content-center"
                  style={{ width: "42px", height: "40px" }}
                  title="Bagikan"
                  aria-label="Bagikan"
                >
                  <FaShareAlt />
                </button>
              </div>

              <div className="d-flex flex-column gap-2 text-secondary small">
                <div className="d-flex align-items-center gap-2">
                  <FaShieldAlt className="text-primary" /> Buku Original & Baru
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaTruck className="text-primary" /> Pengiriman Cepat & Aman
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaUndo className="text-primary" /> Garansi Retur 7 Hari
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REKOMENDASI BUKU (PANAH NEMPEL DI TEPI LUAR CARD) */}
      <section className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="h5 fw-bold mb-1">Rekomendasi Buku Lainnya</h2>
            <p className="text-secondary small mb-0">
              Pilihan lain yang mungkin cocok dengan seleramu.
            </p>
          </div>
          <Link
            to="/books"
            className="btn btn-outline-primary btn-sm rounded-3 px-3 fw-semibold"
          >
            Lihat Semua →
          </Link>
        </div>

        <div className="position-relative">
          <button
            ref={setPrevEl}
            type="button"
            aria-label="Buku sebelumnya"
            className="btn bg-white border rounded-circle shadow-sm d-none d-md-inline-flex align-items-center justify-content-center position-absolute top-50 translate-middle-y"
            style={{
              width: "44px",
              height: "44px",
              left: "-22px",
              zIndex: 10,
              color: "var(--text-color)",
            }}
          >
            <FaChevronLeft size={14} />
          </button>

          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            autoplay={{ delay: 3200, disableOnInteraction: false }}
            navigation={{ prevEl, nextEl }}
            onSwiper={setSwiperInstance}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1.2}
            breakpoints={{
              576: { slidesPerView: 2.2, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 22 },
              1200: { slidesPerView: 4, spaceBetween: 24 },
            }}
            className="pb-5"
          >
            {relatedBooks.map((item) => (
              <SwiperSlide key={item.id}>
                <Link
                  to={`/books/${item.id}`}
                  className="card h-100 text-decoration-none border rounded-4 overflow-hidden bg-white shadow-sm"
                >
                  <div className="position-relative">
                    <img
                      src={item.cover}
                      alt={item.title}
                      className="w-100"
                      style={{ height: "235px", objectFit: "cover" }}
                    />
                    {item.originalPrice > item.price && (
                      <span className="position-absolute top-0 end-0 m-2 badge bg-danger rounded-pill">
                        -
                        {Math.round(
                          ((item.originalPrice - item.price) /
                            item.originalPrice) *
                            100
                        )}
                        %
                      </span>
                    )}
                  </div>
                  <div className="card-body d-flex flex-column p-3">
                    <span className="text-muted small">
                      {CATEGORY_LABELS[item.category] || item.category}
                    </span>
                    <h3 className="h6 fw-bold text-dark mt-1 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-secondary small mb-2">{item.author}</p>
                    <div className="mt-auto d-flex justify-content-between align-items-center small">
                      <span className="fw-bold text-primary">
                        {formatPrice(item.price)}
                      </span>
                      <span className="text-warning fw-semibold d-inline-flex align-items-center gap-1">
                        <FaStar /> {item.rating}
                      </span>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            ref={setNextEl}
            type="button"
            aria-label="Buku berikutnya"
            className="btn bg-white border rounded-circle shadow-sm d-none d-md-inline-flex align-items-center justify-content-center position-absolute top-50 translate-middle-y"
            style={{
              width: "44px",
              height: "44px",
              right: "-22px",
              zIndex: 10,
              color: "var(--text-color)",
            }}
          >
            <FaChevronRight size={14} />
          </button>
        </div>
      </section>
    </main>
  );
}

export default BookDetail;