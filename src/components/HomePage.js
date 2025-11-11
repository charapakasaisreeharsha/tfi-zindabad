// src/components/HomePage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

import Lobby from './Lobby';
import IntroSequence from './IntroSequence';
import StoreHome from './StoreHome';

export default function HomePage() {
  const [view, setView] = useState('lobby'); // 'lobby', 'intro', 'store'
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
      }
    };
    checkUser();
  }, [navigate]);

  useEffect(() => {
    const hasSeenIntro = localStorage.getItem('hasSeenIntro');
    if (hasSeenIntro === 'true') {
      setView('store');
    }
  }, []);

  const handleIntroEnd = () => {
    setView('store');
    localStorage.setItem('hasSeenIntro', 'true');
  };

  return (
    <>
      {view === 'lobby' && <Lobby onStart={() => setView('intro')} />}
      {view === 'intro' && <IntroSequence onEnd={handleIntroEnd} />}
      {view === 'store' && <StoreHome />}
    </>
  );
}
