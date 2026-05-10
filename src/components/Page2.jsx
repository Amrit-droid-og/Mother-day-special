import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const poem = [
  "Maa teri hasi mein basi hai meri jaan,",
  "Tere hone se hi poora hai yeh aasmaan.",
  "Har gham tu mera chup-chaap seh leti hai,",
  "Bin kahe mere dil ki baat samajh leti hai.",
  "Jab bhi gira main, tune hi toh uthaya,",
  "Zindagi jeene ka asli matlab sikhaya.",
  "Tere aanchal ka saaya sabse pyara hai,",
  "Tu hi mera rab, tu hi mera sahara hai."
];

const Line = ({ text }) => {
  return (
    <motion.div 
      className="min-h-[70vh] flex items-center justify-center px-6 w-full"
      initial={{ opacity: 0, y: 80, filter: "blur(15px)", scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ 
        duration: 1.5, 
        delay: 0.1, 
        type: "spring", 
        stiffness: 30, 
        damping: 15 
      }}
    >
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-light text-center leading-relaxed tracking-wide text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        {text}
      </h2>
    </motion.div>
  );
};

const FinalMessage = () => {
  return (
    <motion.div 
      className="min-h-[80vh] flex flex-col items-center justify-center px-8 w-full max-w-4xl mx-auto"
      initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      <div className="w-16 h-[1px] bg-white/30 mb-12"></div>
      <p className="text-xl md:text-3xl lg:text-4xl font-light text-center leading-[2] tracking-wider text-white/90 italic drop-shadow-xl">
        "It isn't much compared to what you have given me, <br className="hidden md:block"/>
        but I did this to assure you that whatever you are doing <br className="hidden md:block"/>
        will be worth it someday."
      </p>
      <div className="w-16 h-[1px] bg-white/30 mt-12"></div>
    </motion.div>
  );
};

const Page2 = ({ onReset }) => {
  const [isBlackout, setIsBlackout] = useState(false);
  const [showFinalText, setShowFinalText] = useState(false);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);
  const bottomRef = useRef(null);

  // Intersection observer for the blackout at the end
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Trigger the 10 second timer when reached the bottom
          setTimeout(() => {
            setIsBlackout(true);
            
            // Wait 1 second after blackout to show final text
            setTimeout(() => {
              setShowFinalText(true);
              
              // Show end screen for 15 seconds then reset to starting page
              setTimeout(() => {
                if (onReset) onReset();
              }, 15000);
            }, 1000);
            
          }, 10000);
          
          observer.disconnect(); // Only trigger once
        }
      },
      { threshold: 0.1 }
    );

    if (bottomRef.current) {
      observer.observe(bottomRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Hide scroll indicator when user starts scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollIndicator(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scrolling during blackout
  useEffect(() => {
    if (isBlackout) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isBlackout]);

  return (
    <>
      <motion.div 
        className="w-full relative min-h-screen bg-transparent"
        initial={{ opacity: 0, y: '50vh' }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{ pointerEvents: isBlackout ? 'none' : 'auto' }}
      >
        {/* Scroll Indicator */}
        <AnimatePresence>
          {showScrollIndicator && (
            <motion.div 
              className="fixed bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 text-white/50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.5 } }}
              transition={{ delay: 1, duration: 1 }}
            >
              <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-5 h-5 opacity-70" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-[40vh] pb-[20vh] w-full flex flex-col items-center">
          {poem.map((line, idx) => (
            <Line key={idx} text={line} />
          ))}
          
          <FinalMessage />

          {/* Invisible element to detect when user reaches the end */}
          <div ref={bottomRef} className="h-10 w-full" />
        </div>
      </motion.div>

      {/* Blackout Overlay */}
      <motion.div
        className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isBlackout ? 1 : 0 }}
        transition={{ duration: 0 }} // Instantly blackout as requested
        style={{ pointerEvents: isBlackout ? 'auto' : 'none' }}
      >
        <AnimatePresence>
          {showFinalText && (
            <motion.div
              className="flex flex-col items-center gap-8"
              initial={{ opacity: 0, filter: "blur(20px)", scale: 0.9 }}
              animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
              transition={{ duration: 3, ease: "easeInOut" }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-widest text-center">
                MAA in mothers day ❌
              </h1>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-widest text-center">
                MAA HarDin ✅
              </h1>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default Page2;
