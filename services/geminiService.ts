import { GoogleGenAI } from "@google/genai";
import { Convocatoria } from "../types";

const apiKey = process.env.API_KEY || '';
// Initialize the client only if the key is present to avoid immediate errors, 
// though actual calls will fail gracefully if missing.
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateCoverLetter = async (convocatoria: Convocatoria, userName: string): Promise<string> => {
  if (!ai) {
    throw new Error("API Key not found. Please configure the API Key.");
  }

  const prompt = `
    Act as an expert career coach and professional copywriter.
    Write a persuasive and professional cover letter (Carta de Presentación) in Spanish for the following job posting.
    
    Candidate Name: ${userName}
    Job Title: ${convocatoria.title}
    Company: ${convocatoria.organization}
    Job Description: ${convocatoria.description}
    Requirements: ${convocatoria.requirements.join(', ')}

    The letter should be formal, enthusiastic, and highlight why the candidate is a good fit based on the requirements.
    Keep it concise (under 300 words).
    Return ONLY the text of the letter, no conversational filler.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No se pudo generar la carta. Intente nuevamente.";
  } catch (error) {
    console.error("Error generating cover letter:", error);
    throw new Error("Error al conectar con el asistente de IA.");
  }
};

export const analyzeMatch = async (convocatoria: Convocatoria): Promise<{ score: number; advice: string }> => {
    if (!ai) return { score: 0, advice: "API Key missing" };

    const prompt = `
        Analyze the following job posting and provide a "Fit Score" (0-100) representing how competitive this role is generally, 
        and provide 1 sentence of advice for an applicant.
        
        Job: ${convocatoria.title} at ${convocatoria.organization}
        Description: ${convocatoria.description}
        
        Return JSON format: { "score": number, "advice": string }
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json"
            }
        });
        
        const text = response.text;
        if (!text) throw new Error("Empty response");
        return JSON.parse(text);
    } catch (e) {
        console.error(e);
        return { score: 75, advice: "Ensure you highlight relevant experience clearly." }; // Fallback
    }
}