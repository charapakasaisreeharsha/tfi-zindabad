// src/components/Lobby.js
import React, { useEffect, useRef } from 'react';
import '../css/lobby.css';

export default function Lobby({ onStart }) {
  const textRef = useRef(null);
  const fullText = "Welcome to the next level of cinema celebration.";

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    let i = 0;
    element.textContent = ''; // Start empty

    const type = () => {
      if (i < fullText.length) {
        element.textContent += fullText.charAt(i);
        i++;
        setTimeout(type, 40); // Typing speed
      }
    };

    const timer = setTimeout(type, 300); // Slight delay before typing
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="lobby-screen">
      <h1 className="typewriter-text" ref={textRef}></h1>
      <button className="cta-button" onClick={onStart}>
        Enter store
        <span className="material-icons">arrow_forward</span>
      </button>
    </div>
  );
}