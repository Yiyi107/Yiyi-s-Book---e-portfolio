import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

export const Cursor = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const update = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsHovering(!!target.closest('button, a, .interactive'));
    };
    window.addEventListener('mousemove', update);
    return () => window.removeEventListener('mousemove', update);
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-screen"
      animate={{
        x: pos.x - (isHovering ? 20 : 10),
        y: pos.y - (isHovering ? 20 : 10),
        width: isHovering ? 40 : 20,
        height: isHovering ? 40 : 20,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
    >
      <div className="w-full h-full rounded-full bg-gold/80 blur-[4px] shadow-[0_0_20px_rgba(212,175,55,0.8)]" />
      {isHovering && (
        <div className="absolute inset-0 rounded-full bg-white/50 blur-[2px] animate-pulse" />
      )}
    </motion.div>
  );
};
