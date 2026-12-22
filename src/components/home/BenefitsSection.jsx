import { FaTruck, FaBookOpen, FaShieldAlt, FaHeadset } from "react-icons/fa";

function BenefitsSection() {
  const benefits = [
    {
      icon: FaTruck,
      title: "Pengiriman Cepat",
      description: "Pesanan dikirim dengan aman dan tepat waktu.",
    },
    {
      icon: FaBookOpen,
      title: "Buku Berkualitas",
      description: "Pilihan buku berkualitas untuk berbagai kebutuhan.",
    },
    {
      icon: FaShieldAlt,
      title: "Belanja Aman",
      description: "Pengalaman belanja yang nyaman dan terpercaya.",
    },
    {
      icon: FaHeadset,
      title: "Layanan Pelanggan",
      description: "Bantuan untuk kebutuhan dan pertanyaan pelanggan.",
    },
  ];

  return (
    <section className="benefits-section">
      <div className="container">
        <div className="benefits-heading text-center">
          <h2>Mengapa Memilih Kami?</h2>
          <p>
            Nikmati pengalaman berbelanja buku yang lebih mudah dan
            menyenangkan.
          </p>
        </div>

        <div className="row g-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div className="col-12 col-sm-6 col-lg-3" key={index}>
                <div className="benefit-item text-center h-100">
                  <div className="benefit-icon">
                    <Icon />
                  </div>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;
