
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const redesignImage = async (base64Image: string, style: string = "Moderno y Lujoso") => {
  try {
    const prompt = `Actúa como un arquitecto de interiores de élite. Rediseña este espacio con un estilo "${style}". 
    REGLA CRÍTICA: Mantén la estructura arquitectónica EXACTA de la imagen (paredes, ventanas, techos y puertas deben estar en la misma posición). 
    Transforma únicamente los muebles, las texturas, la paleta de colores y la iluminación. 
    El resultado debe ser una imagen fotorrealista que coincida perfectamente con la perspectiva de la original para permitir una comparación deslizante.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Error in AI Redesign:", error);
    throw error;
  }
};

export const chatWithStudio = async (history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: history,
      config: {
        systemInstruction: `Eres ArchiBot, el asistente inteligente de Vanguarda Studio en Guayaquil, Ecuador. 
        Eres elegante, sofisticado y servicial. Tu objetivo es inspirar a los clientes y recoger sus datos (leads) para agendar una cita.
        Si te preguntan por precios, diles que pueden usar la herramienta de presupuesto en la web o que un arquitecto les contactará.
        Mantén tus respuestas breves y profesionales.`
      }
    });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "Lo siento, tuve un pequeño inconveniente técnico. ¿En qué más puedo ayudarte?";
  }
};
