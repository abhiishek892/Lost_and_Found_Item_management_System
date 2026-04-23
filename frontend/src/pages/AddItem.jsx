import { useState } from "react";
import api from "../services/api";

const initialState = {
  title: "",
  description: "",
  category: "",
  location: "",
  date: "",
  type: "lost",
  image: "",
};

export default function AddItem() {
  const [formData, setFormData] = useState(initialState);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((prev) => ({
      ...prev,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await api.post("/api/items", formData);
      setMessage("Item posted successfully");
      setFormData(initialState);
    } catch (error) {
      setMessage(
        error.response?.data?.message || error.message || "Could not post item"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-section">
      <form className="form-card wide" onSubmit={handleSubmit}>
        <h2>Add Lost or Found Item</h2>
        <p className="muted">Fill in the details carefully so others can identify it.</p>

        <div className="grid-two">
          <input
            name="title"
            type="text"
            placeholder="Item title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            name="category"
            type="text"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
          />
        </div>

        <textarea
          name="description"
          placeholder="Description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <div className="grid-two">
          <input
            name="location"
            type="text"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            required
          />
          <input
            name="date"
            type="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid-two">
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="lost">Lost</option>
            <option value="found">Found</option>
          </select>
          <input
            name="image"
            type="text"
            placeholder="Image URL (optional)"
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        {message && <p className={message.includes("successfully") ? "success-text" : "error-text"}>{message}</p>}

        <button className="solid-btn full-width" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Item"}
        </button>
      </form>
    </section>
  );
}
