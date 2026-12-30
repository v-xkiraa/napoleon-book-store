function SectionHeading({ title, description, children }) {
  return (
    <div className="shop-section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {children}
    </div>
  );
}

export default SectionHeading;
