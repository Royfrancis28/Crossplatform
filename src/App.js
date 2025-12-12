import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AddAnnouncement from "./components/AddAnnouncement";
import EditAnnouncement from "./components/EditAnnouncement";
import AnnouncementsList from "./components/AnnouncementsList";
import "./App.css";

function App() {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: "Earthquake Drill 2025",
      category: "Earthquake Drill",
      description: "School-wide earthquake drill on March 15 at 9:00 AM.",
    },
    {
      id: 2,
      title: "Intramurals Opening",
      category: "Intrams",
      description: "Join us for the 2025 Intramurals Opening Ceremony!",
    },
  ]);

  const [editingAnnouncement, setEditingAnnouncement] = useState(null);

  const handleAdd = (newData) => {
    setAnnouncements([...announcements, { ...newData, id: Date.now() }]);
  };

  const handleUpdate = (updated) => {
    setAnnouncements(
      announcements.map((ann) => (ann.id === updated.id ? updated : ann))
    );
    setEditingAnnouncement(null);
  };

  const handleDelete = (id) => {
    setAnnouncements(announcements.filter((ann) => ann.id !== id));
  };

  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <aside className="form-section">
          {editingAnnouncement ? (
            <EditAnnouncement
              announcement={editingAnnouncement}
              updateAnnouncement={handleUpdate}
              cancelEdit={() => setEditingAnnouncement(null)}
            />
          ) : (
            <AddAnnouncement addAnnouncement={handleAdd} />
          )}
        </aside>

        <section className="announcement-section">
          <AnnouncementsList
            announcements={announcements}
            editAnnouncement={setEditingAnnouncement}
            deleteAnnouncement={handleDelete}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
