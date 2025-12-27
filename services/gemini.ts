
import { GoogleGenAI } from "@google/genai";

/**
 * Initialize the Gemini API client.
 * Note: process.env.API_KEY is pre-configured in the environment.
 */
const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Basic content generation service.
 * @param prompt - The user input string.
 * @param systemInstruction - Optional system-level guidance for the model.
 * @returns The generated text response.
 */
export const generateAIContent = async (prompt: string, systemInstruction?: string): Promise<string> => {
  try {
    const ai = getGeminiClient();
    // Using gemini-3-pro-preview for complex reasoning and technical advice
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      },
    });

    // response.text is a property, not a method
    return response.text || "No response from AI.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to fetch response from Gemini.");
  }
};
