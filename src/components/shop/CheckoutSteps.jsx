import { FaCheck } from "react-icons/fa6";

const steps = ["Keranjang", "Checkout", "Konfirmasi"];

function CheckoutSteps({ current }) {
  return (
    <ol className="checkout-steps" aria-label="Tahap pembelian">
      {steps.map((step, index) => {
        const number = index + 1;
        const isDone = number < current;
        const isActive = number === current;

        return (
          <li
            key={step}
            className={isActive ? "active" : isDone ? "done" : ""}
            aria-current={isActive ? "step" : undefined}
          >
            <span className="step-number">
              {isDone ? <FaCheck aria-label="Selesai" /> : number}
            </span>
            {step}
          </li>
        );
      })}
    </ol>
  );
}

export default CheckoutSteps;
