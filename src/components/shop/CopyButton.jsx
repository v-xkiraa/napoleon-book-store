import toast from "react-hot-toast";
import { FaCopy } from "react-icons/fa6";

function CopyButton({ value, label }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`${label} disalin.`);
    } catch {
      toast.error("Gagal menyalin. Silakan salin secara manual.");
    }
  };

  return (
    <button
      type="button"
      className="copy-button"
      onClick={handleCopy}
      aria-label={`Salin ${label}`}
    >
      <FaCopy /> Salin
    </button>
  );
}

export default CopyButton;
