
import { GoogleGenAI } from "@google/genai";

// Initializing strictly according to guidelines using process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStyleAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "You are an expert beauty consultant for Dream Beauty Saloon in Sunnyside, Pretoria. Provide friendly, trendy style advice for braids, wigs, nails, and makeup. Keep it encouraging and mention that the salon is always open and located in Sunnyside.",
        temperature: 0.7,
      },
    });
    // response.text is a property, used correctly here.
    return response.text || "I'm sorry, I couldn't generate advice right now. Please message us on WhatsApp for a direct consultation!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Something went wrong. Let's chat on WhatsApp instead!";
  }
};
