
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-8 md:px-16 border-t border-white/5 text-center md:text-left">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rotate-45 flex items-center justify-center">
                <span className="text-black font-bold -rotate-45 text-[10px]">V</span>
            </div>
            <span className="text-lg font-bold tracking-tighter uppercase font-serif">Vanguarda</span>
          </div>
          <p className="opacity-40 text-sm leading-relaxed">
            Elevando el estándar de la arquitectura moderna en el Ecuador desde 2024.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="text-xs uppercase tracking-widest font-bold opacity-70">Ubicación</h5>
          <p className="opacity-40 text-sm">Edificio The Point, Puerto Santa Ana, Piso 12. Guayaquil, Ecuador.</p>
        </div>

        <div className="space-y-4">
          <h5 className="text-xs uppercase tracking-widest font-bold opacity-70">Contacto</h5>
          <p className="opacity-40 text-sm">info@vanguarda.studio<br />+593 9 8765 4321</p>
        </div>

        <div className="space-y-4">
          <h5 className="text-xs uppercase tracking-widest font-bold opacity-70">Social</h5>
          <div className="flex justify-center md:justify-start gap-6 text-sm opacity-40">
            <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
            <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Behance</a>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 opacity-20 text-[10px] uppercase tracking-widest font-bold">
        <p>© 2024 Vanguarda Studio. Todos los derechos reservados.</p>
        <p>Diseño & Visión por AI Engine</p>
      </div>
    </footer>
  );
};

export default Footer;
