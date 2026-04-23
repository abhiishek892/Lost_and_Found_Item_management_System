import { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard";
import api from "../services/api";

export default function LostItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const { data } = await api.get("/api/items?type=lost");
        setItems(data);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || "Failed to load lost items");
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, []);

  return (
    <section className="listing-section">
      <div className="section-heading">
        <h2>Lost Items</h2>
        <p className="muted">Check recent reports from students and staff.</p>
      </div>

      {loading && <p>Loading items...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="card-grid">
        {items.map((item) => (
          <ItemCard key={item._id} item={item} />
        ))}
      </div>
    </section>
  );
}
