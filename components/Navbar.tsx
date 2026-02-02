
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl h-20 flex items-center justify-between px-8 md:px-16 border-b border-white/10"
    >
      <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        <div className="w-8 h-8 bg-white rotate-45 flex items-center justify-center transition-transform group-hover:rotate-0 duration-500">
            <span className="text-black font-bold -rotate-45 group-hover:rotate-0 transition-transform text-xs">V</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold tracking-tighter uppercase font-serif">Vanguarda</span>
          <span className="text-[10px] tracking-[0.2em] font-light opacity-60 uppercase">Estudioarq</span>
        </div>
      </div>

      <a 
        href="#identificacion"
        className="px-6 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-500 shadow-sm hover:shadow-white/20"
      >
        Contacto Directo
      </a>
    </motion.nav>
  );
};

export default Navbar;
