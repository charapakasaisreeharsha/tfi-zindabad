// src/components/OurStory.js
import React from 'react';
import '../css/our-story.css';

export default function OurStory() {
  return (
    <section className="our-story-section">
      <div className="story-container">
        {/* Text */}
        <div className="story-content">
          <h2 className="section-title">Our Story</h2>
          <div className="story-card">
            <p className="story-text">
              TFI Zindabad is an unofficial fans club and merchandise label built by fans, for fans. We celebrate Telugu cinema — its legends, its moments, and the fandom that keeps them alive — with minimalist tees, bold posters, and limited drops.
            </p>
            <p className="story-text">
              <strong>We donate 5% of every sale to vetted social causes</strong> because fandom can and should give back.
            </p>
            <p className="story-text">
              Your love for cinema deserves the spotlight. Tell us your journey as a fan — the whistles, the posters, the memories. We’ll feature your story for the world to see and celebrate the spirit of fandom together.
            </p>
            <button className="btn-join">Join the Movement</button>
          </div>
        </div>
      </div>
    </section>
  );
}