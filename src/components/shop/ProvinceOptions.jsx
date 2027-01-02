import { shippingRegions } from "../../data/shop";

function ProvinceOptions() {
  return (
    <>
      <option value="">Pilih provinsi</option>
      {shippingRegions.map((region) => (
        <optgroup key={region.id} label={region.name}>
          {region.provinces.map((province) => (
            <option key={province}>{province}</option>
          ))}
        </optgroup>
      ))}
    </>
  );
}

export default ProvinceOptions;
