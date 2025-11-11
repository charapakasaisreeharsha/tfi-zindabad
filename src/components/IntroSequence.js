// src/components/IntroSequence.js
import React, { useEffect } from 'react';
import '../css/intro.css';

export default function IntroSequence({ onEnd }) {
  useEffect(() => {
    const timer = setTimeout(onEnd, 5000); // Intro lasts 5s
    return () => clearTimeout(timer);
  }, [onEnd]);

  return (
    <div className="intro">
      <h1 className="intro__title">tfi zindabad</h1>
      <p className="intro__subtitle">Celebrate movies better than ever.</p>
    </div>
  );
}