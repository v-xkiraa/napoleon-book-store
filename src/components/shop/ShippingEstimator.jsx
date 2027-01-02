import { useState } from "react";

import { shippingOptions, shippingRegions } from "../../data/shop";
import { formatPrice } from "../../utils/shop";
import FormField from "./FormField";
import ProvinceOptions from "./ProvinceOptions";

function ShippingEstimator() {
  const [province, setProvince] = useState("");
  const region = shippingRegions.find((item) =>
    item.provinces.includes(province),
  );

  return (
    <section className="shop-card shipping-estimator">
      <div>
        <h2>Cek Estimasi Pengiriman</h2>
        <FormField
          as="select"
          name="estimatorProvince"
          label="Provinsi tujuan"
          value={province}
          onChange={(event) => setProvince(event.target.value)}
        >
          <ProvinceOptions />
        </FormField>
      </div>

      <div aria-live="polite">
        {region ? (
          <dl className="summary-rows">
            {shippingOptions
              .filter((option) => option.id !== "ambil" || region.pickup)
              .map((option) => (
                <div key={option.id}>
                  <dt>
                    {option.name} ·{" "}
                    {option.cost ? formatPrice(option.cost) : "Gratis"}
                  </dt>
                  <dd>{region[option.id] ?? option.estimate}</dd>
                </div>
              ))}
          </dl>
        ) : (
          <p className="shop-note">
            Pilih provinsi untuk melihat tarif dan estimasi waktu tiba.
          </p>
        )}
      </div>
    </section>
  );
}

export default ShippingEstimator;
