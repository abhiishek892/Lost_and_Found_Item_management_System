import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [claims, setClaims] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [itemsResponse, claimsResponse] = await Promise.all([
          api.get("/api/items/my-items"),
          api.get("/api/claims"),
        ]);

        setItems(itemsResponse.data);
        setClaims(claimsResponse.data);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || "Failed to load dashboard");
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <section className="dashboard-section">
      <div className="section-heading">
        <h2>Dashboard</h2>
        <p className="muted">See your posted items and submitted claims.</p>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>My Items</h3>
          {items.length === 0 ? (
            <p className="muted">No items posted yet.</p>
          ) : (
            items.map((item) => (
              <div className="list-row" key={item._id}>
                <strong>{item.title}</strong>
                <span>
                  {item.type} | {item.status}
                </span>
              </div>
            ))
          )}
        </div>

        <div className="dashboard-card">
          <h3>My Claims</h3>
          {claims.length === 0 ? (
            <p className="muted">No claims submitted yet.</p>
          ) : (
            claims.map((claim) => (
              <div className="list-row" key={claim._id}>
                <strong>{claim.itemId?.title || "Item"}</strong>
                <span>{claim.claimStatus}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
