import React from "react";
import "./AnnouncementList.css"; // <- IMPORTANT: import CSS file

function AnnouncementsList({ announcements, editAnnouncement, deleteAnnouncement }) {
  return (
    <div className="ann-container">
      <h2 className="ann-title">📢 School Announcements</h2>

      {announcements.length === 0 && (
        <p className="empty-msg">No announcements yet.</p>
      )}

      <div className="ann-grid">
        {announcements.map((ann) => (
          <div className="ann-card" key={ann.id}>
            
            <div className="ann-header">
              <span className="category-tag">{ann.category}</span>
              <h3 className="ann-card-title">{ann.title}</h3>
            </div>

            <p className="ann-desc">{ann.description}</p>

            <div className="ann-actions">
              <button className="edit-btn" onClick={() => editAnnouncement(ann)}>
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteAnnouncement(ann.id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default AnnouncementsList;
