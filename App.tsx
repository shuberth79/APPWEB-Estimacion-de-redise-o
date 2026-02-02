
import React from 'react';
import Navbar from './components/Navbar';
import EstimaInversion from './components/EstimaInversion';
import Chatbot from './components/Chatbot';
import LiveAssistant from './components/LiveAssistant';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#050505] selection:bg-white selection:text-black">
      <Navbar />
      
      <main>
        <EstimaInversion />
      </main>

      <Footer />
      <Chatbot />
      <LiveAssistant />

      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[-5%] w-[600px] h-[600px] bg-white/5 blur-[160px] rounded-full"></div>
        <div className="absolute bottom-[20%] right-[-5%] w-[700px] h-[700px] bg-blue-500/5 blur-[160px] rounded-full"></div>
        <div className="absolute top-[50%] left-[40%] w-[300px] h-[300px] bg-white/[0.02] blur-[120px] rounded-full"></div>
      </div>
    </div>
  );
};

export default App;
