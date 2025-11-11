import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../css/fanverse.css";

const FANVERSES = [
  {
    id: "og",
    title: "OG - The Power King",
    description: "A high-octane gangster saga starring Power Star Pawan Kalyan.",
    banner_url: "https://upload.wikimedia.org/wikipedia/en/d/d1/OG_2024_film_poster.jpg",
    color: "#e11d48"
  },
  {
    id: "maheshbabu",
    title: "Superstar Mahesh Babu",
    description: "The Prince of Tollywood — class, style, and perfection.",
    banner_url: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Mahesh_Babu_in_2023.jpg",
    color: "#2563eb"
  }
];

export default function Fanverse() {
  const navigate = useNavigate();

  const handleEnterUniverse = (id) => {
    navigate(`/collection/${id}`);
  };

  return (
    <>
      <Navbar />
      <div className="fanverse-showcase">
        <div className="fanverse-title-section">
          <h1 className="fanverse-title">Fanverse</h1>
        </div>
        <div className="fanverse-grid">
          {FANVERSES.map((fanverse) => (
            <div key={fanverse.id} className="fanverse-card">
              <div
                className="card-banner"
                style={{ backgroundImage: `url(${fanverse.banner_url})` }}
              >
                <div className="card-overlay"></div>
                <div className="card-content">
                  <h2 className="card-title">{fanverse.title}</h2>
                  <p className="card-description">{fanverse.description}</p>
                  <button
                    className="enter-btn"
                    style={{ backgroundColor: fanverse.color }}
                    onClick={() => handleEnterUniverse(fanverse.id)}
                  >
                    Enter Universe
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
