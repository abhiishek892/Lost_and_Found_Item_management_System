import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero-section">
      <div className="hero-copy">
        <span className="eyebrow">Campus-ready MERN project</span>
        <h1>Track lost items, report found items, and reconnect owners fast.</h1>
        <p>
          This system lets students and staff post lost or found belongings,
          search records, and submit claim requests from one place.
        </p>

        <div className="hero-actions">
          <Link className="solid-btn" to="/add-item">
            Report an Item
          </Link>
          <Link className="ghost-btn" to="/found-items">
            Browse Found Items
          </Link>
        </div>
      </div>

      <div className="hero-panel">
        <div className="panel-card warm">
          <strong>Lost something?</strong>
          <p>Post title, place, date, and description in under a minute.</p>
        </div>
        <div className="panel-card cool">
          <strong>Found something?</strong>
          <p>Upload details so the right owner can claim it with proof.</p>
        </div>
      </div>
    </section>
  );
}
