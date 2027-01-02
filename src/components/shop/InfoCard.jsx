function InfoCard({ icon: Icon, label, title, children }) {
  return (
    <article className="shop-card info-card">
      <Icon aria-hidden="true" />
      <h3>{title}</h3>
      <span className="info-label">{label}</span>
      <p>{children}</p>
    </article>
  );
}

export default InfoCard;
