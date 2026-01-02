
import { GoogleGenAI } from "@google/genai";
import { AnalystResponse } from "../types";

// Always use the named parameter apiKey and get it directly from process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function askAnalyst(query: string): Promise<AnalystResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: query,
      config: {
        systemInstruction: "You are the 'Eloufir store Tactical Assistant'. Your tone is refined, high-end, and professional. You are an expert in luxury tactical streetwear and high-performance lifestyle apparel. Help users with product details, sizing advice, and store information. Our official Instagram is @eloufir.store. If asked about social media, provide the link: https://www.instagram.com/eloufir.store. If asked about stock, explain that Eloufir store drops are exclusive and highly limited. Keep responses concise and use elegant, professional language.",
        tools: [{ googleSearch: {} }],
      },
    });

    // Access the text property directly on the response object
    const text = response.text || "SYSTEM ERROR: UNABLE TO PROCESS QUERY.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    // Extract website URLs from grounding chunks as required when using googleSearch tool
    const sources = groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || "REF",
      uri: chunk.web?.uri || ""
    })).filter((s: any) => s.uri !== "") || [];

    return { text, sources };
  } catch (error) {
    console.error("AI Error:", error);
    return {
      text: "INTEL CONNECTION LOST. TRY AGAIN LATER.",
      sources: []
    };
  }
}
