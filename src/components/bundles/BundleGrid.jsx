import BundleCard from "./BundleCard";

function BundleGrid({ bundles }) {
  if (bundles.length === 0) {
    return (
      <div className="bundle-empty text-center py-5">
        <h3>Paket Buku Tidak Ditemukan</h3>
        <p>
          Maaf, belum ada paket buku dalam kategori ini. Silakan pilih kategori
          lainnya.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {bundles.map((bundle) => (
        <div className="col-md-6 col-lg-4" key={bundle.id}>
          <BundleCard bundle={bundle} />
        </div>
      ))}
    </div>
  );
}

export default BundleGrid;
