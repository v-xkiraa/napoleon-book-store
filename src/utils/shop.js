import { books } from "../data/books";
import { categories } from "../data/categories";
import { shippingRegions } from "../data/shop";

const HOUR_IN_MS = 60 * 60 * 1000;

export function formatPrice(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDateTime(timestamp) {
  const text = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(timestamp);

  return `${text} WIB`;
}

export function findBook(id) {
  return books.find((book) => book.id === id);
}

export function getCategoryTitle(slug) {
  return categories.find((category) => category.slug === slug)?.title ?? slug;
}

// Estimasi mengikuti provinsi tujuan; jika belum dipilih, pakai estimasi umum
export function getShippingEstimate(option, province) {
  const region = shippingRegions.find((item) =>
    item.provinces.includes(province),
  );

  return region?.[option.id] ?? option.estimate;
}

// Nomor pesanan: NPL-TahunBulanTanggal-4 angka acak, contoh: NPL-261101-4827
export function createOrderNumber(date) {
  const year = String(date.getFullYear()).slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const random = Math.floor(1000 + Math.random() * 9000);

  return `NPL-${year}${month}${day}-${random}`;
}

export function getPaymentDeadline(createdAt, hours) {
  return createdAt + hours * HOUR_IN_MS;
}

export function getOrderStatus(order, now) {
  if (order.paidAt) return "paid";
  return now >= order.deadline ? "expired" : "pending";
}

// Rekomendasi: buku dengan kategori yang sama lebih dulu, lalu rating tertinggi
export function getRecommendations(referenceBooks, excludedIds, limit = 8) {
  const favoriteCategories = referenceBooks.map((book) => book.category);

  return books
    .filter((book) => !excludedIds.includes(book.id))
    .sort((a, b) => {
      const categoryScore =
        favoriteCategories.includes(b.category) -
        favoriteCategories.includes(a.category);

      return categoryScore || b.rating - a.rating;
    })
    .slice(0, limit);
}
