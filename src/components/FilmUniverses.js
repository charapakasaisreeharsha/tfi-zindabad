import React, { useLayoutEffect, useRef, useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { supabase } from '../lib/supabase';
import "../css/universes.css";

import OG0 from "../assets/OG/OG_0.jpg";
import OG1 from "../assets/OG/OG_1.jpg";
import OG2 from "../assets/OG/OG_2.jpg";
import OG3 from "../assets/OG/OG_3.jpg";
import OG4 from "../assets/OG/OG_4.png";
import OG5 from "../assets/OG/OG_5.jpeg";
import OG6 from "../assets/OG/OG_6.jpg";
import OG7 from "../assets/OG/OG_7.jpg";
import OG8 from "../assets/OG/OG_8.jpeg";

gsap.registerPlugin(ScrollTrigger);

export default function FilmUniverses() {
  const sectionRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .order("created_at", { ascending: false });

        if (error) throw error;
        setProducts(data || []);
      } catch (err) {
        console.error('Failed to fetch products:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Temporarily disabled GSAP animation to prevent DOM manipulation conflicts with React 19
  // useLayoutEffect(() => {
  //   let tl;
  //   let scrollTrigger;

  //   const initAnimation = () => {
  //     const section = sectionRef.current;
  //     if (!section) return;

  //     const centerTile = section.querySelector(".grid-item.center");
  //     const textOverlay = section.querySelector(".text-overlay");
  //     const storeCardsOverlay = section.querySelector(".store-cards-overlay");
  //     const gridItems = section.querySelectorAll(".grid-item:not(.center)");

  //     tl = gsap.timeline({
  //       scrollTrigger: {
  //         trigger: section,
  //         start: "top top",
  //         end: "+=300%",
  //         scrub: true,
  //         pin: true,
  //         anticipatePin: 1,
  //       },
  //     });

  //     // 1️⃣ Fade/scale background tiles slightly
  //     tl.to(gridItems, {
  //       scale: 0.9,
  //       opacity: 0.4,
  //       ease: "power2.out",
  //       stagger: 0.05,
  //     });

  //     // 2️⃣ Zoom center tile to fullscreen and fade in store cards overlay
  //     tl.to(
  //       centerTile,
  //       {
  //         scale: 6,
  //         zIndex: 10,
  //         ease: "power2.inOut",
  //       },
  //       "<"
  //     );

  //     tl.to(
  //       storeCardsOverlay,
  //       {
  //         opacity: 1,
  //         duration: 0.8,
  //         ease: "power2.out",
  //       },
  //       "<"
  //     );

  //     // 3️⃣ Fade in overlay text (after fullscreen)
  //     tl.to(
  //       textOverlay,
  //       {
  //         opacity: 1,
  //         y: 0,
  //         duration: 0.8,
  //         ease: "power2.out",
  //       },
  //       "-=0.3"
  //     );

  //     // 5️⃣ Hold at full screen
  //     tl.to({}, { duration: 1 }); // hold time at full screen
  //   };

  //   // Small delay to ensure DOM is ready
  //   const timeoutId = setTimeout(initAnimation, 100);

  //   return () => {
  //     clearTimeout(timeoutId);
  //     if (tl) {
  //       tl.kill();
  //       tl = null;
  //     }
  //     ScrollTrigger.getAll().forEach((st) => st.kill());
  //   };
  // }, []);

  const images = [OG0, OG1, OG2, OG3, OG4, OG5, OG6, OG7, OG8];

  return (
    <section className="universes-section" ref={sectionRef}>
      {/* Grid of 9 images */}
      <div className="grid">
        {Array.from({ length: 9 }).map((_, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const isCenter = row === 1 && col === 1;
          return (
            <div
              key={`grid-item-${i}`}
              className={`grid-item ${isCenter ? "center" : ""}`}
              style={{
                backgroundImage: `url(${images[i]})`,
              }}
            ></div>
          );
        })}
      </div>


      {/* Store Cards Overlay */}
      <div className="store-cards-overlay">
        <div className="store-cards-container">
          <div className="store-cards-scroll">
            {products.concat(products).map((product, index) => (
              <div key={`${product.id}-${index}`} className="store-card">
                <div className="store-card-image">
                  <img
                    src={product.image_url}
                    alt={product.name}
                    onError={(e) => e.target.src = "/og1.jpg"}
                  />
                </div>
                <div className="store-card-info">
                  <h3 className="store-card-title">{product.name}</h3>
                  <p className="store-card-price">₹{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <button className="btn-show-more">Show More</button>
      </div>
    </section>
  );
}
