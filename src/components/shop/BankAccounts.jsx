import { bankAccounts } from "../../data/shop";
import CopyButton from "./CopyButton";

function BankAccounts() {
  return (
    <ul className="bank-list">
      {bankAccounts.map(({ bank, number }) => (
        <li key={bank}>
          <strong>{bank}</strong>
          <span>
            {number}
            <small>a.n. PT Napoleon Pustaka</small>
          </span>
          <CopyButton
            value={number.replaceAll(" ", "")}
            label={`Nomor rekening ${bank}`}
          />
        </li>
      ))}
    </ul>
  );
}

export default BankAccounts;
