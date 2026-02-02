
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, X, Volume2, Sparkles, Loader2 } from 'lucide-react';
import { GoogleGenAI, Modality } from '@google/genai';

// Audio Helpers
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const LiveAssistant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isListening, setIsListening] = useState(false);
  
  const sessionRef = useRef<any>(null);
  const audioContextInRef = useRef<AudioContext | null>(null);
  const audioContextOutRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);

  const stopSession = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    sourcesRef.current.forEach(source => source.stop());
    sourcesRef.current.clear();
    setIsActive(false);
    setIsConnected(false);
    setIsListening(false);
  }, []);

  const startSession = async () => {
    setIsActive(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      
      audioContextInRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      audioContextOutRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsListening(true);
            
            const source = audioContextInRef.current!.createMediaStreamSource(streamRef.current!);
            const scriptProcessor = audioContextInRef.current!.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              sessionPromise.then(session => {
                if (sessionRef.current) {
                  session.sendRealtimeInput({ media: pcmBlob });
                }
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(audioContextInRef.current!.destination);
          },
          onmessage: async (message) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio && audioContextOutRef.current) {
              const ctx = audioContextOutRef.current;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(ctx.destination);
              
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => stopSession(),
          onerror: (e) => {
            console.error("Live Error:", e);
            stopSession();
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Charon' } }
          },
          systemInstruction: `Eres un arquitecto senior de Vanguarda Studio en Guayaquil. 
          Tu voz debe ser inspiradora, sofisticada y profesional. 
          Ayudas a los clientes a entender cómo la IA y el diseño de vanguardia pueden transformar sus hogares o negocios. 
          Conoces bien sectores como Samborondón, Puerto Santa Ana y Vía a la Costa. 
          Si preguntan por presupuestos, guíalos sobre cómo usar la calculadora en la web. 
          Sé breve, directo y extremadamente cortés.`
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error("Failed to start voice session:", err);
      stopSession();
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <div className="fixed bottom-8 right-32 z-[60]">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={isActive ? stopSession : startSession}
          className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-colors ${
            isActive ? 'bg-red-500 text-white' : 'bg-white text-black'
          }`}
        >
          {isActive ? <X className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
          
          {/* Status Dot */}
          <div className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isActive ? 'bg-red-400' : 'bg-green-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-4 w-4 ${isActive ? 'bg-red-500' : 'bg-green-500'}`}></span>
          </div>
        </motion.button>
      </div>

      {/* Voice Assistant Overlay */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-2xl flex flex-col items-center justify-center p-8"
          >
            <div className="max-w-md w-full text-center space-y-12">
              <div className="relative">
                {/* Visualizer Orb */}
                <motion.div
                  animate={{
                    scale: isListening ? [1, 1.2, 1] : 1,
                    boxShadow: isListening 
                      ? ["0 0 20px rgba(255,255,255,0.1)", "0 0 60px rgba(255,255,255,0.3)", "0 0 20px rgba(255,255,255,0.1)"] 
                      : "0 0 20px rgba(255,255,255,0.1)"
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-48 h-48 rounded-full bg-gradient-to-tr from-white/20 via-white/5 to-transparent mx-auto flex items-center justify-center border border-white/20 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-white/5 blur-3xl animate-pulse"></div>
                  {isConnected ? (
                    <div className="flex gap-1 items-center">
                      {[1, 2, 3, 4, 5].map(i => (
                        <motion.div
                          key={i}
                          animate={{ height: isListening ? [10, 40, 10] : 4 }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                          className="w-1 bg-white rounded-full"
                        />
                      ))}
                    </div>
                  ) : (
                    <Loader2 className="w-12 h-12 text-white animate-spin opacity-40" />
                  )}
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 space-y-2"
                >
                  <h3 className="text-2xl font-serif font-bold italic">Arquitecto Vanguarda</h3>
                  <p className="text-[10px] uppercase tracking-[0.4em] opacity-40 font-bold">
                    {isConnected ? "Conectado en tiempo real" : "Estableciendo conexión segura..."}
                  </p>
                </motion.div>
              </div>

              <div className="glass-card p-6 rounded-3xl border-white/10 space-y-6">
                <p className="text-sm opacity-60 italic leading-relaxed">
                  "Hola, soy tu consultor senior. Puedo ayudarte a imaginar tu próximo espacio de lujo en Samborondón o analizar las tendencias de diseño actual."
                </p>
                
                <div className="flex justify-center gap-4">
                  <button 
                    onClick={stopSession}
                    className="px-8 py-3 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl"
                  >
                    Finalizar Sesión
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center gap-6 opacity-40">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Audio HD</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Gemini Live</span>
                </div>
              </div>
            </div>

            <button 
              onClick={stopSession}
              className="absolute top-12 right-12 p-4 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default LiveAssistant;
