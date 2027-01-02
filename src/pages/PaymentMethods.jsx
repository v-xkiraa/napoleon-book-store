import { Link } from "react-router";

import BankAccounts from "../components/shop/BankAccounts";
import FaqAccordion from "../components/shop/FaqAccordion";
import InfoCard from "../components/shop/InfoCard";
import SectionHeading from "../components/shop/SectionHeading";
import ShopPage from "../components/shop/ShopPage";
import { paymentFaqs, paymentOptions } from "../data/shop";

function PaymentMethods() {
  return (
    <ShopPage
      title="Metode Pembayaran"
      description="Pilih cara bayar yang paling mudah untukmu. Semua metode tidak dikenakan biaya tambahan."
    >
      <section className="row g-4">
        {paymentOptions.map((option) => (
          <div className="col-sm-6 col-lg-3" key={option.id}>
            <InfoCard
              icon={option.icon}
              label={option.title}
              title={option.name}
            >
              {option.description}
            </InfoCard>
          </div>
        ))}
      </section>

      <section className="shop-section">
        <SectionHeading
          title="Perbandingan Metode Pembayaran"
          description="Perhatikan waktu verifikasi dan batas pembayarannya."
        />
        <div className="shop-table table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Metode</th>
                <th scope="col">Pilihan Tersedia</th>
                <th scope="col">Biaya Admin</th>
                <th scope="col">Waktu Verifikasi</th>
                <th scope="col">Batas Pembayaran</th>
              </tr>
            </thead>
            <tbody>
              {paymentOptions.map((option) => (
                <tr key={option.id}>
                  <th scope="row">{option.name}</th>
                  <td>{option.summary}</td>
                  <td>Gratis</td>
                  <td>{option.verification}</td>
                  <td>{option.hours} jam</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shop-section row g-4">
        <div className="col-lg-7">
          <div className="shop-card h-100">
            <h2>Rekening Transfer Bank</h2>
            <BankAccounts />
            <p className="shop-note">
              Nomor rekening hanya contoh untuk simulasi.
            </p>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="shop-card h-100">
            <h2>Langkah Pembayaran</h2>
            <ol className="shop-steps-list">
              <li>
                Pilih metode pembayaran di halaman{" "}
                <Link to="/checkout">Checkout</Link>.
              </li>
              <li>Klik Buat Pesanan untuk mendapatkan nomor pesanan.</li>
              <li>Bayar sesuai petunjuk sebelum batas waktu berakhir.</li>
              <li>Setelah pembayaran terverifikasi, pesanan kami kemas.</li>
              <li>Nomor resi pengiriman dikirim melalui email.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="shop-section">
        <SectionHeading title="Pertanyaan Seputar Pembayaran" />
        <FaqAccordion items={paymentFaqs} />
        <p className="shop-note">
          Masih butuh bantuan? <Link to="/contact">Hubungi kami</Link>.
        </p>
      </section>

      <p className="shop-notice">
        Halaman ini merupakan bagian dari simulasi toko buku. Tidak ada
        transaksi atau pembayaran sungguhan.
      </p>
    </ShopPage>
  );
}

export default PaymentMethods;
