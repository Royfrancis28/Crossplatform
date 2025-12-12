import React, { useState } from "react";

function EditAnnouncement({ announcement, updateAnnouncement, cancelEdit }) {
  const categories = [
    "Earthquake Drill",
    "Intrams",
    "Enrollment",
    "Holiday",
    "General Announcement",
  ];

  const [formData, setFormData] = useState(announcement);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAnnouncement(formData);
  };

  return (
    <div className="form">
      <h2>Edit Announcement</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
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
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Update</button>
        <button type="button" className="cancel" onClick={cancelEdit}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditAnnouncement;
