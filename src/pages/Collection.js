import React from "react";
import { useParams, Link } from "react-router-dom";
import "../css/fanverse.css";

const FANVERSES = {
  og: {
    id: "og",
    title: "OG - The Power King",
    description: "The high-octane gangster drama starring Power Star Pawan Kalyan.",
    about:
      "Experience the world of OG — a dark, stylish saga of a powerful gangster reborn. This fanverse celebrates the style, swag, and charisma of Power Star Pawan Kalyan.",
    banner_url: "https://upload.wikimedia.org/wikipedia/en/d/d1/OG_2024_film_poster.jpg",
    main_color: "#e11d48",
    products: [
      {
        id: 1,
        name: "OG T-Shirt",
        price: 999,
        image_url: "https://via.placeholder.com/300x300?text=OG+Tee",
      },
      {
        id: 2,
        name: "OG Mug",
        price: 499,
        image_url: "https://via.placeholder.com/300x300?text=OG+Mug",
      },
    ],
  },
  maheshbabu: {
    id: "maheshbabu",
    title: "Superstar Mahesh Babu",
    description:
      "The Prince of Tollywood — style, class, and perfection in every frame.",
    about:
      "Welcome to the universe of Superstar Mahesh Babu — an icon of charm, humility, and cinematic brilliance. Celebrate his journey from Pokiri to Sarkaru Vaari Paata.",
    banner_url:
      "https://upload.wikimedia.org/wikipedia/commons/3/3b/Mahesh_Babu_in_2023.jpg",
    main_color: "#2563eb",
    products: [
      {
        id: 1,
        name: "Mahesh Babu Hoodie",
        price: 1299,
        image_url: "https://via.placeholder.com/300x300?text=Mahesh+Babu+Hoodie",
      },
      {
        id: 2,
        name: "Mahesh Poster",
        price: 299,
        image_url: "https://via.placeholder.com/300x300?text=Mahesh+Poster",
      },
    ],
  },
};

export default function Collection() {
  const { id } = useParams();
  const fanverse = FANVERSES[id];

  if (!fanverse) {
    return (
      <div className="fanverse-container">
        <h2>Fanverse Not Found 😢</h2>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="fanverse-container">
      <div
        className="fanverse-banner"
        style={{
          backgroundImage: `url(${fanverse.banner_url})`,
          borderColor: fanverse.main_color,
        }}
      >
        <div className="overlay"></div>
        <h1 style={{ color: fanverse.main_color }}>{fanverse.title}</h1>
        <p>{fanverse.description}</p>
      </div>

      <div className="fanverse-about">
        <h2 style={{ color: fanverse.main_color }}>About</h2>
        <p>{fanverse.about}</p>
      </div>

      <div className="fanverse-products">
        <h2 style={{ color: fanverse.main_color }}>Merchandise</h2>
        <div className="product-grid">
          {fanverse.products.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image_url} alt={product.name} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>
              <button style={{ background: fanverse.main_color }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
