import {
  FaBuildingColumns,
  FaHashtag,
  FaQrcode,
  FaStore,
  FaTruck,
  FaTruckFast,
  FaWallet,
} from "react-icons/fa6";

export const MAX_QUANTITY = 10;

export const shippingOptions = [
  {
    id: "reguler",
    name: "Reguler",
    cost: 15000,
    estimate: "1-7 hari kerja, sesuai wilayah",
    description:
      "Pilihan hemat untuk pengiriman ke seluruh Indonesia dengan tarif tetap.",
    icon: FaTruck,
  },
  {
    id: "ekspres",
    name: "Ekspres",
    cost: 30000,
    estimate: "1-4 hari kerja, sesuai wilayah",
    description:
      "Pengiriman prioritas untuk kamu yang ingin segera mulai membaca.",
    icon: FaTruckFast,
  },
  {
    id: "ambil",
    name: "Ambil di Toko",
    cost: 0,
    estimate: "Siap dalam 1 hari kerja",
    description:
      "Ambil sendiri pesananmu di toko Napoleon di Sumatera Utara tanpa ongkos kirim.",
    icon: FaStore,
  },
];

export const shippingRegions = [
  {
    id: "sumut",
    name: "Sumatera Utara",
    reguler: "1-2 hari kerja",
    ekspres: "1 hari kerja",
    pickup: true,
    provinces: ["Sumatera Utara"],
  },
  {
    id: "sumatera",
    name: "Pulau Sumatera lainnya",
    reguler: "2-3 hari kerja",
    ekspres: "1-2 hari kerja",
    pickup: false,
    provinces: [
      "Aceh",
      "Sumatera Barat",
      "Riau",
      "Kepulauan Riau",
      "Jambi",
      "Bengkulu",
      "Sumatera Selatan",
      "Kepulauan Bangka Belitung",
      "Lampung",
    ],
  },
  {
    id: "jawa-bali",
    name: "Pulau Jawa & Bali",
    reguler: "2-4 hari kerja",
    ekspres: "1-2 hari kerja",
    pickup: false,
    provinces: [
      "Banten",
      "DKI Jakarta",
      "Jawa Barat",
      "Jawa Tengah",
      "DI Yogyakarta",
      "Jawa Timur",
      "Bali",
    ],
  },
  {
    id: "kalimantan-sulawesi",
    name: "Kalimantan & Sulawesi",
    reguler: "3-5 hari kerja",
    ekspres: "2-3 hari kerja",
    pickup: false,
    provinces: [
      "Kalimantan Barat",
      "Kalimantan Tengah",
      "Kalimantan Selatan",
      "Kalimantan Timur",
      "Kalimantan Utara",
      "Sulawesi Utara",
      "Gorontalo",
      "Sulawesi Tengah",
      "Sulawesi Barat",
      "Sulawesi Selatan",
      "Sulawesi Tenggara",
    ],
  },
  {
    id: "timur",
    name: "Nusa Tenggara, Maluku & Papua",
    reguler: "5-7 hari kerja",
    ekspres: "3-4 hari kerja",
    pickup: false,
    provinces: [
      "Nusa Tenggara Barat",
      "Nusa Tenggara Timur",
      "Maluku",
      "Maluku Utara",
      "Papua",
      "Papua Barat",
      "Papua Barat Daya",
      "Papua Pegunungan",
      "Papua Selatan",
      "Papua Tengah",
    ],
  },
];

export const processingSchedule = [
  {
    day: "Senin - Jumat",
    hours: "08.00 - 17.00 WIB",
    cutoff: "Pembayaran sebelum 14.00 WIB",
  },
  {
    day: "Sabtu",
    hours: "08.00 - 13.00 WIB",
    cutoff: "Pembayaran sebelum 11.00 WIB",
  },
  {
    day: "Minggu & Hari Libur",
    hours: "Tutup",
    cutoff: "Dikirim hari kerja berikutnya",
  },
];

export const paymentOptions = [
  {
    id: "transfer-bank",
    name: "Transfer Bank",
    title: "Transfer Manual",
    summary: "BCA, Mandiri, BNI, BRI",
    description:
      "Transfer ke rekening Napoleon Book Store, lalu konfirmasi pembayaran di halaman pesananmu.",
    verification: "Maksimal 1x24 jam",
    hours: 24,
    icon: FaBuildingColumns,
  },
  {
    id: "virtual-account",
    name: "Virtual Account",
    title: "Nomor Unik",
    summary: "BCA, Mandiri, BNI, BRI, Permata",
    description:
      "Setiap pesanan mendapat nomor virtual account sendiri dan terverifikasi secara otomatis.",
    verification: "Otomatis (± 5 menit)",
    hours: 24,
    icon: FaHashtag,
  },
  {
    id: "e-wallet",
    name: "E-Wallet",
    title: "Dompet Digital",
    summary: "GoPay, OVO, DANA, ShopeePay",
    description:
      "Bayar langsung dari aplikasi dompet digital favoritmu tanpa menyalin nomor rekening.",
    verification: "Otomatis (instan)",
    hours: 1,
    icon: FaWallet,
  },
  {
    id: "qris",
    name: "QRIS",
    title: "Scan & Bayar",
    summary: "Semua aplikasi yang mendukung QRIS",
    description:
      "Cukup scan kode QR dari aplikasi bank atau e-wallet apa pun yang mendukung QRIS.",
    verification: "Otomatis (instan)",
    hours: 1,
    icon: FaQrcode,
  },
];

export const bankAccounts = [
  { bank: "BCA", number: "123 456 7890" },
  { bank: "Mandiri", number: "106 000 1234 567" },
  { bank: "BNI", number: "098 765 4321" },
  { bank: "BRI", number: "0123 01 000456 30 7" },
];

export const paymentFaqs = [
  {
    question: "Apa yang terjadi jika saya terlambat membayar?",
    answer:
      "Pesanan dibatalkan otomatis setelah batas pembayaran berakhir. Buka halaman pesanan lalu pilih Pesan Lagi untuk memasukkan buku yang sama ke keranjang.",
  },
  {
    question: "Apakah bisa mengganti metode pembayaran?",
    answer:
      "Metode pembayaran tidak bisa diubah setelah pesanan dibuat. Silakan buat pesanan baru dengan metode yang diinginkan. Pesanan lama batal otomatis jika tidak dibayar.",
  },
  {
    question:
      "Bagaimana jika pembayaran sudah dilakukan tetapi belum terverifikasi?",
    answer:
      "Untuk transfer manual, verifikasi membutuhkan waktu maksimal 1x24 jam. Jika lebih dari itu, hubungi kami dengan menyertakan nomor pesanan dan bukti transfer.",
  },
];
