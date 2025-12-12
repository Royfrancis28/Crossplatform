import React, { useState } from "react";

function AddAnnouncement({ addAnnouncement }) {
  const categories = [
    "Earthquake Drill",
    "Intrams",
    "Enrollment",
    "Holiday",
    "General Announcement",
  ];

  const [formData, setFormData] = useState({
    title: "",
    category: categories[0],
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addAnnouncement(formData);
    setFormData({ title: "", category: categories[0], description: "" });
  };

  return (
    <div className="form">
      <h2>Add Announcement</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Event Title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map((cat, i) => (
            <option key={i}>{cat}</option>
          ))}
        </select>

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Event</button>
      </form>
    </div>
  );
}

export default AddAnnouncement;
