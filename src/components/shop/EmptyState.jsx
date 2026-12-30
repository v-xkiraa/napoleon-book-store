import { Link } from "react-router";

function EmptyState({ icon: Icon, title, description, to, action }) {
  return (
    <section className="shop-empty">
      <Icon aria-hidden="true" />
      <h2>{title}</h2>
      <p>{description}</p>
      <Link to={to} className="btn btn-primary">
        {action}
      </Link>
    </section>
  );
}

export default EmptyState;
