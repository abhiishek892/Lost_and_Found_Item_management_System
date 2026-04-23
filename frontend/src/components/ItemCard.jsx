import { Link } from "react-router-dom";

export default function ItemCard({ item }) {
  return (
    <article className="card">
      <div className="card-badge-row">
        <span className={`type-pill ${item.type}`}>{item.type}</span>
        <span className="status-pill">{item.status}</span>
      </div>

      <h3>{item.title}</h3>
      <p className="muted">{item.description}</p>

      <div className="card-meta">
        <span>{item.category}</span>
        <span>{item.location}</span>
        <span>{new Date(item.date).toLocaleDateString()}</span>
      </div>

      <Link className="solid-btn full-width" to={`/item/${item._id}`}>
        View Details
      </Link>
    </article>
  );
}
