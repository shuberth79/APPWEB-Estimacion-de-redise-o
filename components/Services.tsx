
import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Home, Building2, Palette } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-8 h-8" />,
    title: "Residencial de Lujo",
    desc: "Casas que narran historias. Diseño personalizado para un estilo de vida exclusivo en Samborondón y Vía a la Costa."
  },
  {
    icon: <Building2 className="w-8 h-8" />,
    title: "Proyectos Comerciales",
    desc: "Espacios de trabajo y retail que potencian marcas. Funcionalidad estética en el corazón de Guayaquil."
  },
  {
    icon: <Layout className="w-8 h-8" />,
    title: "Remodelaciones IA",
    desc: "Visualización instantánea del potencial de tu hogar. Tecnología propia para ver el futuro hoy."
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Interiorismo Pro",
    desc: "Curaduría de materiales y mobiliario. Cada detalle cuenta en la creación de una atmósfera única."
  }
];

const Services: React.FC = () => {
  return (
    <section id="estudio" className="py-24 px-8 md:px-16 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h3 className="text-sm uppercase tracking-[0.3em] opacity-50 mb-4">Nuestra Experiencia</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-2xl group transition-all duration-500 hover:bg-white/5"
            >
              <div className="mb-8 opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                {s.icon}
              </div>
              <h4 className="text-xl font-bold mb-4">{s.title}</h4>
              <p className="opacity-50 text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-8 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs uppercase tracking-widest font-bold">Saber más →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
