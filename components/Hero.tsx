
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const images = [
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000", // Modern Office
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=2000", // Minimalist House
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=2000", // Industrial Loft
  "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=2000"  // Architecture dusk
];

const Hero: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10"
      >
        <h2 className="text-xs md:text-sm uppercase tracking-[0.6em] mb-6 opacity-80 font-semibold drop-shadow-lg">Arquitectura de Vanguardia • Guayaquil</h2>
        <h1 className="text-6xl md:text-9xl font-serif font-bold mb-8 leading-[1.1] tracking-tighter drop-shadow-2xl">
          Rediseñamos la <br /> <span className="italic text-white/90">forma de vivir.</span>
        </h1>
      </motion.div>

      <div className="absolute inset-0 -z-10">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 0.6, scale: 1.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 3.5, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <img 
              src={images[index]} 
              alt="Arquitectura Vanguarda" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Superior and Inferior gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-[#050505]"></div>
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#050505] to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 opacity-40"
      >
        <div className="w-[1px] h-24 bg-gradient-to-b from-white via-white/50 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
