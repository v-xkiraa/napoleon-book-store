import { Link } from "react-router";

import InfoCard from "../components/shop/InfoCard";
import SectionHeading from "../components/shop/SectionHeading";
import ShippingEstimator from "../components/shop/ShippingEstimator";
import ShopPage from "../components/shop/ShopPage";
import {
  processingSchedule,
  shippingOptions,
  shippingRegions,
} from "../data/shop";
import { formatPrice } from "../utils/shop";

function ShippingInformation() {
  return (
    <ShopPage
      title="Informasi Pengiriman"
      description="Kami mengirim buku ke seluruh Indonesia dengan tarif tetap."
    >
      <section className="row g-4">
        {shippingOptions.map((option) => (
          <div className="col-md-4" key={option.id}>
            <InfoCard
              icon={option.icon}
              label={option.cost ? formatPrice(option.cost) : "Gratis"}
              title={option.name}
            >
              {option.description}
            </InfoCard>
          </div>
        ))}
      </section>

      <div className="shop-section">
        <ShippingEstimator />
      </div>

      <section className="shop-section">
        <SectionHeading
          title="Estimasi Waktu per Wilayah"
          description="Dihitung sejak pesanan dikirim dari gudang."
        />
        <div className="shop-table table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Wilayah Tujuan</th>
                <th scope="col">Reguler</th>
                <th scope="col">Ekspres</th>
                <th scope="col">Ambil di Toko</th>
              </tr>
            </thead>
            <tbody>
              {shippingRegions.map((region) => (
                <tr key={region.id}>
                  <th scope="row">{region.name}</th>
                  <td>{region.reguler}</td>
                  <td>{region.ekspres}</td>
                  <td>{region.pickup ? "Tersedia" : "Tidak tersedia"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shop-section row g-4">
        <div className="col-lg-7">
          <SectionHeading
            title="Jadwal Pemrosesan"
            description="Bayar sebelum batas waktu agar pesanan dikirim di hari yang sama."
          />
          <div className="shop-table table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th scope="col">Hari</th>
                  <th scope="col">Jam Operasional</th>
                  <th scope="col">Batas Kirim Hari Ini</th>
                </tr>
              </thead>
              <tbody>
                {processingSchedule.map((item) => (
                  <tr key={item.day}>
                    <th scope="row">{item.day}</th>
                    <td>{item.hours}</td>
                    <td>{item.cutoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="shop-card h-100">
            <h2>Ketentuan Pengiriman</h2>
            <ul className="shop-steps-list">
              <li>Setiap buku dikemas dengan plastik dan bubble wrap.</li>
              <li>Nomor resi dikirim melalui email setelah paket diserahkan ke kurir.</li>
              <li>Pastikan alamat dan nomor telepon saat checkout sudah benar.</li>
              <li>
                Jika buku diterima rusak, <Link to="/contact">hubungi kami</Link>{" "}
                maksimal 2x24 jam dengan menyertakan video unboxing.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="shop-card shop-cta">
        <div>
          <h2>Sudah menentukan buku pilihanmu?</h2>
          <p>Pilih layanan pengiriman saat checkout.</p>
        </div>
        <Link to="/cart" className="btn btn-primary">
          Lihat Keranjang
        </Link>
      </section>
    </ShopPage>
  );
}

export default ShippingInformation;
