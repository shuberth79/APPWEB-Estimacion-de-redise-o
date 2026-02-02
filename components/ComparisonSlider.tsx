
import React, { useState } from 'react';

interface ComparisonSliderProps {
  original: string;
  redesigned: string;
}

const ComparisonSlider: React.FC<ComparisonSliderProps> = ({ original, redesigned }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-ew-resize">
      {/* Redesigned Image (Background) */}
      <img src={redesigned} alt="Rediseñado" className="absolute inset-0 w-full h-full object-cover" />
      
      {/* Original Image (Foreground with Clip) */}
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden" 
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img src={original} alt="Original" className="absolute inset-0 w-full h-full object-cover" />
      </div>

      {/* Slider Control */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPos}
        onChange={handleMove}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />

      {/* Visual Divider Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white z-10 pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-black/10">
          <div className="flex gap-1">
             <div className="w-1 h-3 bg-black/20 rounded-full"></div>
             <div className="w-1 h-3 bg-black/20 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Labels - Updated to Uppercase */}
      <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold z-30 pointer-events-none">ANTES</div>
      <div className="absolute bottom-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] uppercase tracking-widest font-bold z-30 pointer-events-none">PROPUESTA VANGUARDA</div>
    </div>
  );
};

export default ComparisonSlider;
