import React from 'react';
import { motion } from 'framer-motion';

const Page1 = ({ onContinue }) => {
  return (
    <motion.div 
      className="fixed inset-0 flex flex-col items-center justify-center bg-transparent z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 0.8,
        filter: "blur(10px)",
        transition: { duration: 1.2, ease: "easeInOut" }
      }}
    >
      <div className="flex flex-col items-center gap-8 max-w-md w-full px-6 text-center">
        {/* Profile Picture Container */}
        <motion.div 
          className="relative w-36 h-36 rounded-full bg-surface/30 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.05)] overflow-hidden"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.2, type: "spring", stiffness: 40 }}
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent"></div>
          {/* Default minimalist grey silhouette avatar with a question mark */}
          <div className="relative flex flex-col items-center justify-center w-full h-full text-secondary/80">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 opacity-30 mt-6 drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor">
              <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
            </svg>
            <span className="absolute text-5xl font-light text-white opacity-90 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">?</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.p 
          className="text-lg md:text-xl font-light tracking-widest text-primary/90 drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
        >
          Sorry, I have no pics for my mum.
        </motion.p>

        {/* Button */}
        <motion.button
          onClick={onContinue}
          className="mt-6 px-10 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs md:text-sm tracking-[0.2em] uppercase transition-all duration-300 backdrop-blur-md cursor-pointer text-white/90 shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Just click here to continue
        </motion.button>
      </div>
    </motion.div>
  );
};

export default Page1;
