import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [claimData, setClaimData] = useState({ message: "", contactInfo: "" });
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const { data } = await api.get(`/api/items/${id}`);
        setItem(data);
      } catch (error) {
        setNotice(error.response?.data?.message || "Failed to load item");
      }
    };

    fetchItem();
  }, [id]);

  const handleChange = (event) => {
    setClaimData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleClaim = async (event) => {
    event.preventDefault();
    setNotice("");

    try {
      await api.post("/api/claims", { itemId: id, ...claimData });
      setNotice("Claim submitted successfully");
      setClaimData({ message: "", contactInfo: "" });
    } catch (error) {
      setNotice(
        error.response?.data?.message ||
          error.message ||
          "Could not submit claim"
      );
    }
  };

  if (!item) {
    return (
      <section className="listing-section">
        <p>{notice || "Loading item details..."}</p>
      </section>
    );
  }

  return (
    <section className="details-layout">
      <div className="details-card">
        <span className={`type-pill ${item.type}`}>{item.type}</span>
        <h2>{item.title}</h2>
        <p>{item.description}</p>

        <div className="details-grid">
          <div>
            <strong>Category</strong>
            <p>{item.category}</p>
          </div>
          <div>
            <strong>Location</strong>
            <p>{item.location}</p>
          </div>
          <div>
            <strong>Date</strong>
            <p>{new Date(item.date).toLocaleDateString()}</p>
          </div>
          <div>
            <strong>Status</strong>
            <p>{item.status}</p>
          </div>
        </div>
      </div>

      <form className="form-card" onSubmit={handleClaim}>
        <h3>Claim This Item</h3>
        <p className="muted">Explain why the item belongs to you.</p>

        <textarea
          name="message"
          rows="4"
          placeholder="Write your claim message"
          value={claimData.message}
          onChange={handleChange}
          required
        />
        <input
          name="contactInfo"
          type="text"
          placeholder="Contact number or email"
          value={claimData.contactInfo}
          onChange={handleChange}
          required
        />

        {notice && (
          <p className={notice.includes("successfully") ? "success-text" : "error-text"}>
            {notice}
          </p>
        )}

        <button className="solid-btn full-width" type="submit">
          Submit Claim
        </button>
      </form>
    </section>
  );
}
