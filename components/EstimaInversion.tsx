
import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, RefreshCcw, ArrowRight, Check, Send, ChevronRight } from 'lucide-react';
import { redesignImage } from '../services/geminiService';
import ComparisonSlider from './ComparisonSlider';
import { GUAYAQUIL_SECTORS, ProjectType, BudgetLevel, LeadData } from '../types';

const EstimaInversion: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<LeadData>({
    name: '',
    email: '',
    m2: 120,
    projectType: ProjectType.NEW_BUILD,
    sector: GUAYAQUIL_SECTORS[0],
    budgetLevel: BudgetLevel.PREMIUM,
    spaces: []
  });

  const spacesOptions = ["SALA", "COMEDOR", "COCINA", "MASTER", "ESTUDIO", "TERRAZA", "PISCINA", "ÁREA SOCIAL"];

  // Dummy calculation for the estimation
  const estimatedValue = useMemo(() => {
    const basePrice = {
      [BudgetLevel.BASIC]: 450,
      [BudgetLevel.STANDARD]: 650,
      [BudgetLevel.PREMIUM]: 950,
      [BudgetLevel.LUXURY]: 1400,
    }[formData.budgetLevel] || 650;
    
    return formData.m2 * basePrice;
  }, [formData.m2, formData.budgetLevel]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processAI = async () => {
    if (!image) return;
    setLoading(true);
    try {
      const redesined = await redesignImage(image);
      setResult(redesined);
    } catch (err) {
      alert("Error al procesar la imagen. Intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const toggleSpace = (space: string) => {
    setFormData(prev => ({
      ...prev,
      spaces: prev.spaces.includes(space) 
        ? prev.spaces.filter(s => s !== space)
        : [...prev.spaces, space]
    }));
  };

  if (isSubmitted) {
    return (
      <section id="estima tu inversión" className="py-24 px-8 md:px-16 flex items-center justify-center bg-[#050505]">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-12 rounded-[3rem] text-center max-w-xl border border-white/10">
          <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/20">
            <Check className="text-white w-10 h-10" />
          </div>
          <h2 className="text-4xl font-serif font-bold mb-4">Misión Cumplida</h2>
          <p className="opacity-60 mb-8 text-lg">Tu presupuesto inteligente para {formData.sector} está siendo procesado. Revisa tu bandeja de entrada en {formData.email}.</p>
          <button onClick={() => { setIsSubmitted(false); setImage(null); setResult(null); setStep(1); }} className="px-10 py-4 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
            Nueva Consulta
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section id="estima tu inversión" className="py-24 px-8 md:px-16 relative overflow-hidden bg-[#050505] min-h-screen flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full">
        
        {/* Header Section - Centered vertically in its space */}
        <div className="flex flex-col mb-16 text-center items-center justify-center min-h-[30vh]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="space-y-4"
            >
                <h3 className="text-[10px] md:text-xs uppercase tracking-[0.5em] opacity-40 font-bold">Arquitectura de Vanguardia • Guayaquil</h3>
                <h1 className="text-4xl md:text-7xl font-serif font-bold leading-[1.1] tracking-tighter">
                  Rediseñamos la <br /> <span className="italic text-white/90">forma de vivir.</span>
                </h1>
                <p className="text-lg md:text-xl font-medium opacity-60">Solicite su presupuesto estimado</p>
            </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
            
            {/* Left Column: Visualizer */}
            <div className="lg:col-span-8 flex flex-col">
                <div className="flex-1 flex flex-col space-y-6">
                    {!result ? (
                      <div className="glass-card rounded-[2.5rem] p-1 border-white/20 overflow-hidden shadow-2xl flex-1 flex flex-col">
                        {!image ? (
                          <div 
                            onClick={() => fileInputRef.current?.click()}
                            className="flex-1 border-2 border-dashed border-white/20 rounded-[2.3rem] flex flex-col items-center justify-center cursor-pointer hover:border-white/40 transition-all group bg-white/[0.01]"
                          >
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform border border-white/10">
                                <Upload className="w-8 h-8 opacity-30 group-hover:opacity-100" />
                            </div>
                            <p className="text-lg font-medium opacity-40 text-center px-4">Arrastra o sube una foto de tu espacio</p>
                            <span className="text-[10px] uppercase tracking-[0.3em] opacity-20 mt-4">JPG, PNG (MÁX 10MB)</span>
                            <input type="file" ref={fileInputRef} onChange={handleUpload} className="hidden" accept="image/*" />
                          </div>
                        ) : (
                          <div className="relative flex-1 aspect-video rounded-[2.3rem] overflow-hidden group">
                            <img src={image} className="w-full h-full object-cover" alt="Previsualización" />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                                <button 
                                  onClick={() => setImage(null)}
                                  className="p-5 bg-white/10 backdrop-blur-2xl rounded-full border border-white/20 hover:bg-white/20 transition-all"
                                >
                                  <RefreshCcw className="w-6 h-6" />
                                </button>
                                <button 
                                  onClick={processAI}
                                  className="px-10 py-5 bg-white text-black rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
                                >
                                  Generar Propuesta
                                </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex-1 space-y-6 flex flex-col">
                         <ComparisonSlider original={image!} redesigned={result} />
                         <div className="flex items-center justify-between glass-card p-6 rounded-[2rem] border-white/20 shadow-xl">
                            <div className="flex items-center gap-6">
                                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
                                    <Sparkles className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-[10px] uppercase tracking-[0.3em] opacity-40 font-bold mb-1">FIDELIDAD ESTRUCTURAL</p>
                                    <p className="text-sm font-medium opacity-80">Compara el rediseño fotorrealista con la estructura original.</p>
                                </div>
                            </div>
                         </div>
                      </div>
                    )}
                </div>
            </div>

            {/* Right Column: Unified Steps Container */}
            <div className="lg:col-span-4 flex flex-col h-full min-h-[500px]">
                <div className="glass-card rounded-[2.5rem] border-white/20 shadow-2xl flex flex-col h-full overflow-hidden p-8 bg-black/40 backdrop-blur-xl">
                    {/* Interactive Step Buttons - Inside the box */}
                    <div className="flex bg-white/5 p-1 rounded-full border border-white/30 backdrop-blur-md mb-8">
                        <button 
                          onClick={() => setStep(1)}
                          className={`flex-1 text-center py-3 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all ${step === 1 ? 'bg-white text-black shadow-lg' : 'opacity-40 hover:opacity-100'}`}
                        >
                          PASO 1
                        </button>
                        <button 
                          onClick={() => setStep(2)}
                          className={`flex-1 text-center py-3 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all ${step === 2 ? 'bg-white text-black shadow-lg' : 'opacity-40 hover:opacity-100'}`}
                        >
                          PASO 2
                        </button>
                        <button 
                          onClick={() => setStep(3)}
                          className={`flex-1 text-center py-3 rounded-full text-[9px] font-bold uppercase tracking-widest transition-all ${step === 3 ? 'bg-white text-black shadow-lg' : 'opacity-40 hover:opacity-100'}`}
                        >
                          PASO 3
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div 
                            key={`step-${step}`}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex flex-col flex-1"
                        >
                            {/* Step Title/Progress removed per user request */}

                            {step === 1 && (
                                <div className="space-y-6 flex flex-col flex-1">
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">UBICACIÓN EN GUAYAQUIL</label>
                                        <div className="relative">
                                          <select value={formData.sector} onChange={e => setFormData({...formData, sector: e.target.value})} className="w-full bg-[#222] border border-white/40 p-5 rounded-2xl focus:border-white/60 outline-none appearance-none text-base cursor-pointer hover:bg-white/[0.03] transition-colors text-white">
                                              {GUAYAQUIL_SECTORS.map(s => <option key={s} value={s} className="bg-[#222]">{s}</option>)}
                                          </select>
                                          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">
                                            <ArrowRight className="rotate-90 w-4 h-4" />
                                          </div>
                                        </div>
                                        <p className="text-[10px] opacity-30 leading-relaxed italic mt-4">La ubicación permite ajustar los costos de transporte y materiales por zona.</p>
                                    </div>
                                    <div className="mt-auto pt-8">
                                        <button 
                                          onClick={() => setStep(2)} 
                                          className="w-full py-5 bg-white/5 border border-white/40 rounded-2xl font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 group"
                                        >
                                          SIGUIENTE <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-10 flex flex-col flex-1">
                                    <div className="space-y-6">
                                        <div className="flex justify-between items-center">
                                            <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">EXTENSIÓN DEL PROYECTO</label>
                                            <span className="text-3xl font-serif font-bold whitespace-nowrap">{formData.m2} m²</span>
                                        </div>
                                        <input type="range" min="20" max="800" step="10" value={formData.m2} onChange={e => setFormData({...formData, m2: parseInt(e.target.value)})} className="w-full h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-white" />
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] uppercase tracking-[0.4em] font-bold opacity-40">NIVEL DE ACABADO</label>
                                        <div className="flex flex-col gap-3">
                                            {Object.values(BudgetLevel).map(l => (
                                                <button 
                                                  key={l} 
                                                  onClick={() => setFormData({...formData, budgetLevel: l})} 
                                                  className={`p-4 rounded-xl border text-[10px] uppercase font-bold tracking-widest transition-all ${formData.budgetLevel === l ? 'bg-white text-black border-white shadow-xl' : 'border-white/40 hover:border-white/60 hover:bg-white/[0.02]'}`}
                                                >
                                                  {l}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="mt-auto pt-8">
                                        <button 
                                          onClick={() => setStep(3)} 
                                          className="w-full py-5 bg-white/5 border border-white/40 rounded-2xl font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 group"
                                        >
                                          DEFINIR ESPACIOS <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-8 flex flex-col flex-1">
                                    <div className="grid grid-cols-2 gap-2 mb-4">
                                        {spacesOptions.map(space => (
                                            <button 
                                              key={space} 
                                              onClick={() => toggleSpace(space)} 
                                              className={`p-4 rounded-xl border text-[9px] uppercase font-bold tracking-widest transition-all ${formData.spaces.includes(space) ? 'bg-white text-black border-white shadow-xl' : 'border-white/40 hover:border-white/60 hover:bg-white/[0.02]'}`}
                                            >
                                              {space}
                                            </button>
                                        ))}
                                    </div>
                                    
                                    {/* Blurred Budget Result */}
                                    <div className="relative p-6 rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden flex flex-col items-center justify-center min-h-[120px]">
                                        <div className="absolute inset-0 backdrop-blur-[10px] bg-black/20 z-10"></div>
                                        <div className="z-0 blur-[6px] text-center select-none">
                                            <p className="text-[10px] uppercase tracking-widest opacity-40 font-bold mb-2">Presupuesto Estimado</p>
                                            <p className="text-4xl font-serif font-bold italic">$ {estimatedValue.toLocaleString()}</p>
                                        </div>
                                        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-4">
                                            <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
                                              <p className="text-[9px] uppercase tracking-[0.2em] font-bold">Solicita tu estimación detallada</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-auto pt-4">
                                      <button onClick={() => setIsSubmitted(true)} className="w-full py-5 bg-white text-black rounded-2xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 text-[10px] shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:scale-[1.02] transition-transform">
                                          SOLICITE ESTIMACIÓN <ChevronRight className="w-4 h-4" />
                                      </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>

        {/* Identity Inputs Card */}
        <motion.div 
            id="identificacion"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-[2.5rem] p-10 border-white/20 shadow-2xl mb-12 scroll-mt-24"
        >
            <div className="space-y-8">
                <h4 className="text-xl font-serif font-bold italic opacity-80">Identificación de Cliente</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">NOMBRE COMPLETO</label>
                        <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white/5 border border-white/40 p-4 rounded-xl focus:border-white/80 focus:bg-white/[0.08] outline-none text-base placeholder:opacity-20 transition-all" placeholder="Ej. Juan Pérez" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-40">EMAIL DE CONTACTO</label>
                        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-white/5 border border-white/40 p-4 rounded-xl focus:border-white/80 focus:bg-white/[0.08] outline-none text-base placeholder:opacity-20 transition-all" placeholder="juan@email.com" />
                    </div>
                </div>
            </div>
        </motion.div>

        {/* Ventajas section */}
        <div className="glass-card p-10 rounded-[2.5rem] border-white/20 relative overflow-hidden group shadow-xl mb-12">
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/5 rounded-full blur-[80px]"></div>
            <h5 className="text-2xl font-serif font-bold mb-12 italic text-center">Ventajas de la Visión Vanguarda</h5>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <li className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20"><Check className="w-6 h-6 text-white" /></div>
                    <div className="space-y-2">
                        <p className="text-sm font-bold tracking-widest uppercase">Diseño Guiado.</p>
                        <p className="text-xs opacity-50 leading-relaxed">Resultados basados en tus preferencias y estilo.</p>
                    </div>
                </li>
                <li className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20"><Check className="w-6 h-6 text-white" /></div>
                    <div className="space-y-2">
                        <p className="text-sm font-bold tracking-widest uppercase">Métricas de m².</p>
                        <p className="text-xs opacity-50 leading-relaxed">Presupuestos adaptados a costos locales.</p>
                    </div>
                </li>
                <li className="flex flex-col items-center text-center space-y-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20"><Check className="w-6 h-6 text-white" /></div>
                    <div className="space-y-2">
                        <p className="text-sm font-bold tracking-widest uppercase">Agilidad Creativa.</p>
                        <p className="text-xs opacity-50 leading-relaxed">Visualización inmediata para decisiones rápidas.</p>
                    </div>
                </li>
            </ul>
        </div>

        {/* Footer info box */}
        <div className="glass-card p-6 rounded-[2rem] border-white/20 text-center shadow-lg max-w-sm mx-auto mb-16">
            <p className="text-[10px] uppercase tracking-widest opacity-40 mb-2 font-bold">ESTADO DEL MOTOR IA</p>
            <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest">Optimizado para Ecuador</span>
            </div>
        </div>
      </div>

      {loading && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-2xl flex items-center justify-center">
            <div className="text-center space-y-8">
                <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-[4px] border-white/5 rounded-full"></div>
                    <div className="absolute inset-0 border-[4px] border-white border-t-transparent rounded-full animate-spin"></div>
                    <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-white animate-pulse" />
                </div>
                <div>
                    <h3 className="text-3xl font-serif font-bold mb-3 tracking-tight">Transformando tu Visión...</h3>
                    <p className="text-[11px] uppercase tracking-[0.5em] opacity-40 animate-pulse font-bold">Generando Propuesta Arquitectónica</p>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};

export default EstimaInversion;
