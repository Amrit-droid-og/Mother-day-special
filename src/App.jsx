import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Page1 from './components/Page1';
import Page2 from './components/Page2';
import Background from './components/Background';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const audioRef = useRef(null);

  useEffect(() => {
    // Lower volume for a soothing effect
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
    }
  }, []);

  const handleStart = () => {
    setCurrentPage(2);
    // Play audio on first user interaction
    if (audioRef.current) {
      audioRef.current.play().catch(error => {
        console.log("Audio autoplay failed:", error);
      });
    }
  };

  const handleReset = () => {
    setCurrentPage(1);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <div className="w-full bg-black overflow-x-hidden min-h-screen relative text-primary">
      {/* Background Music: 'Meri Maa' from Taare Zameen Par */}
      {/* Make sure to place the mp3 file named 'meri-maa.mp3' in your /public folder */}
      <audio 
        ref={audioRef} 
        loop 
        src="/meri-maa.mp3" 
        style={{ display: 'none' }}
      />

      <Background />

      <div className="relative z-10 w-full h-full">
        {/* Watermark */}
        <div className="fixed top-6 right-8 z-50 opacity-30 select-none pointer-events-none mix-blend-screen">
          <span className="text-xs md:text-sm font-light tracking-[0.3em] uppercase text-white drop-shadow-md">Amrit-Dev</span>
        </div>

        <AnimatePresence mode="wait">
          {currentPage === 1 && (
            <Page1 key="page1" onContinue={handleStart} />
          )}
          {currentPage === 2 && (
            <Page2 key="page2" onReset={handleReset} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
