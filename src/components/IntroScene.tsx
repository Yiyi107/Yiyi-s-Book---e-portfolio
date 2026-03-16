import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const IntroScene = ({ onOpen }: { onOpen: () => void, key?: React.Key }) => {
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div 
      className="fixed inset-0 bg-[#05050a] flex flex-col items-center justify-center z-40 overflow-hidden"
      exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    >
      {/* Stars */}
      <div className={`absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><circle cx="20" cy="20" r="1" fill="white" opacity="0.5"/><circle cx="150" cy="80" r="1.5" fill="white" opacity="0.8"/><circle cx="300" cy="250" r="1" fill="white" opacity="0.4"/><circle cx="80" cy="320" r="2" fill="white" opacity="0.6"/></svg>')] opacity-50 animate-[spin_200s_linear_infinite]`} />
      
      {/* Mist */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-0" />

      {/* Floating Book */}
      <motion.div
        className="relative z-10 cursor-none interactive w-48 h-64 md:w-64 md:h-80"
        animate={{ y: [-10, 10, -10] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        onClick={onOpen}
        whileHover={{ scale: 1.05, filter: 'drop-shadow(0 0 30px rgba(212,175,55,0.6))' }}
      >
        <div className="w-full h-full bg-cover rounded-r-lg border-l-4 border-gold/50 shadow-2xl flex items-center justify-center">
          <div className="border-2 border-gold/30 w-5/6 h-5/6 rounded-r flex items-center justify-center p-4 text-center">
            <span className="font-title text-gold text-2xl md:text-3xl font-bold tracking-widest drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]">
              YIYI'S<br/>BOOK
            </span>
          </div>
        </div>
      </motion.div>

      {/* Glowing Text */}
      <div className="absolute bottom-24 z-10 overflow-hidden whitespace-nowrap">
        <motion.h1 
          className="font-script text-gold text-4xl md:text-5xl drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]"
          initial={{ width: 0 }}
          animate={{ width: textVisible ? '100%' : 0 }}
          transition={{ duration: 3, ease: "linear" }}
        >
          Welcome to Yiyi's Book
        </motion.h1>
      </div>
      
      <motion.div 
        className="absolute bottom-12 z-10 text-gold/60 font-body text-sm tracking-widest uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: textVisible ? 1 : 0 }}
        transition={{ delay: 1, duration: 2 }}
      >
        Click the book to open
      </motion.div>
    </motion.div>
  );
};
