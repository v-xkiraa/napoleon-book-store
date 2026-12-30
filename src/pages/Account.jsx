import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import toast, { Toaster } from "react-hot-toast";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound
} from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import "../styles/account.css";

const quotes = [
  {
    title: "Setiap halaman punya cerita.",
    text: "Temukan buku yang menemani perjalanan dan membuka sudut pandang baru."
  },
  {
    title: "Mulai petualangan membaca.",
    text: "Satu buku yang tepat bisa menjadi awal dari banyak kemungkinan."
  },
  {
    title: "Ruang untuk terus bertumbuh.",
    text: "Bangun kebiasaan membaca bersama koleksi pilihan Napoleon."
  }
];

function AccountVisual() {
  return (
    <motion.aside
      className="account-visual"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.55 }}
    >
      <div className="account-visual-shade"></div>
      <Link to="/" className="account-visual-brand">
        <span className="account-brand-mark">N</span>
        Napoleon
        <small>BOOK STORE</small>
      </Link>
      <div className="account-visual-bottom">
        <span className="account-kicker">
          <BookOpen size={15} />
          YOUR NEXT CHAPTER STARTS HERE
        </span>
        <Swiper
          modules={[Autoplay, Pagination]}
          autoplay={{
            delay: 4200,
            disableOnInteraction: false
          }}
          pagination={{ clickable: true }}
          loop={true}
          className="account-quote-slider"
        >
          {quotes.map((quote) => (
            <SwiperSlide key={quote.title}>
              <h2>{quote.title}</h2>
              <p>{quote.text}</p>
            </SwiperSlide>
          ))}

        </Swiper>

      </div>
    </motion.aside>
  );
}

function FormField({
  label,
  name,
  type = "text",
  placeholder,
  register,
  error,
  icon: Icon,
  rules,
  right
}) {
  return (
    <label className="account-field">
      <span>{label}</span>
      <span className={`account-input-wrap ${error ? "has-error" : ""}`}>
        <Icon size={18} className="account-input-icon" />
        <input
          type={type}
          placeholder={placeholder}
          autoComplete={
            name === "password"
              ? "current-password"
              : name
          }
          {...register(name, rules)}
        />
        {right}
      </span>
      {error && (
        <small className="account-error">
          {error.message}
        </small>
      )}
    </label>
  );
}

export default function Account() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isRegister = pathname === "/register";
  const isForgot = pathname === "/forgot-password";
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: {
      errors,
      isSubmitting
    }
  } = useForm({
    mode: "onTouched"
  });

  const onSubmit = async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 450);
    });
    if (isForgot) {
      toast.success(
        "Simulasi: instruksi pemulihan akan dikirim jika email terdaftar."
      );
    }
    else if (isRegister) {
      toast.success(
        "Pendaftaran demo berhasil divalidasi!"
      );
      navigate("/login");
    }
    else {
      toast.success(
        "Form login berhasil divalidasi. Autentikasi belum diaktifkan."
      );

    }
  };
  return (

    <main className="account-page-shell">
      <Toaster
        position="top-center"
        toastOptions={{ duration: 3500 }}
      />
      <div
        className={`account-layout ${
          isForgot ? "account-layout-forgot" : ""
        }`}
      >
        {!isForgot && <AccountVisual />}
        <motion.section
          className="account-panel"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
        >
          <div className="account-panel-inner">
            <p className="account-overline">
              NAPOLEON BOOK STORE
            </p>
            <h1>
              {isForgot
                ? "Pulihkan kata sandi"
                : isRegister
                  ? "Buat akun baru"
                  : "Selamat datang kembali!"
              }
            </h1>
            <p className="account-subtitle">
              {isForgot
                ? "Masukkan email yang kamu gunakan untuk akun Napoleon."
                : isRegister
                  ? "Daftar dan temukan bacaan favoritmu berikutnya."
                  : "Masuk untuk melanjutkan petualangan membaca kamu."
              }
            </p>
            <form
              className="account-form-modern"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              {isRegister && (
                <FormField
                  label="Nama lengkap"
                  name="name"
                  placeholder="Nama kamu"
                  icon={UserRound}
                  register={register}
                  error={errors.name}
                  rules={{
                    required: "Nama wajib diisi.",
                    minLength: {
                      value: 3,
                      message: "Nama minimal 3 karakter."
                    }
                  }}
                />
              )}
              <FormField
                label="Alamat email"
                name="email"
                type="email"
                placeholder="nama@email.com"
                icon={Mail}
                register={register}
                error={errors.email}
                rules={{
                  required: "Email wajib diisi.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Format email belum benar."
                  }
                }}
              />
              {!isForgot && (
                <FormField
                  label="Kata sandi"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimal 8 karakter"
                  icon={LockKeyhole}
                  register={register}
                  error={errors.password}
                  rules={{
                    required: "Kata sandi wajib diisi.",
                    minLength: {
                      value: 8,
                      message: "Kata sandi minimal 8 karakter."
                    }
                  }}
                  right={
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => {
                        setShowPassword(!showPassword);
                      }}
                      aria-label={
                        showPassword
                          ? "Sembunyikan kata sandi"
                          : "Tampilkan kata sandi"
                      }
                    >
                      {showPassword
                        ? <EyeOff size={18} />
                        : <Eye size={18} />
                      }
                    </button>
                  }
                />
              )}
              {isRegister && (
                <FormField
                  label="Konfirmasi kata sandi"
                  name="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  placeholder="Ulangi kata sandi"
                  icon={LockKeyhole}
                  register={register}
                  error={errors.confirmPassword}
                  rules={{
                    required: "Konfirmasi kata sandi wajib diisi.",
                    validate: (value) =>
                      value === watch("password") ||
                      "Kata sandi tidak sama."
                  }}
                />
              )}
              {!isRegister && !isForgot && (
                <div className="account-form-meta">

                  <label className="remember-check">
                    <input type="checkbox" />
                    <span>Ingat saya</span>
                  </label>

                  <Link to="/forgot-password">
                    Lupa kata sandi?
                  </Link>
                </div>
              )}
              <button
                className="account-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Memproses..."
                  : isForgot
                    ? "Kirim instruksi"
                    : isRegister
                      ? "Buat akun"
                      : "Masuk ke akun"
                }
                <ArrowRight size={18} />
              </button>
            </form>
            <div className="account-divider">
              <span>atau</span>
            </div>
            <p className="account-switch-text">
              {isForgot
                ? "Sudah ingat kata sandi?"
                : isRegister
                  ? "Sudah punya akun?"
                  : "Belum punya akun?"
              }
              {" "}
              <Link
                to={
                  isForgot || isRegister
                    ? "/login"
                    : "/register"
                }
              >
                {isForgot || isRegister
                  ? "Masuk"
                  : "Daftar sekarang"
                }
              </Link>
            </p>
            {/* Informasi demonstrasi */}
            <p className="account-demo-disclaimer">
              {isForgot
                ? "Fitur pemulihan ini masih berupa simulasi tampilan."
                : "Ini merupakan demonstrasi antarmuka. Data tidak disimpan dan belum terhubung ke sistem autentikasi."
              }
            </p>
            {/* Kembali ke halaman utama */}
            <Link to="/" className="account-back-home">
              ← Kembali ke beranda
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
