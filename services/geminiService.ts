import { GoogleGenAI, Type } from "@google/genai";
import { SearchResponse } from "../types";

export const queryMultiAI = async (query: string): Promise<SearchResponse> => {
  // Always use process.env.API_KEY directly in the GoogleGenAI constructor
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Upgrade to gemini-3-pro-preview for complex reasoning and summarization tasks
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `You are an AI aggregator. For the given problem/query: "${query}", 
    generate distinct responses from the perspective of these 6 tools: 
    ChatGPT, Microsoft Copilot, Perplexity AI, Jasper, Notion AI, and Grammarly. 
    
    For EACH tool, also provide a highly relevant 'imageKeyword' (1-3 words) that visually represents the core subject of that tool's specific answer (e.g., "quantum computer", "clean code", "healthy salad").
    
    Then, analyze which one is the "best" answer based on clarity, depth, and accuracy.
    Provide a brief overall summary of the findings.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          results: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                toolName: { type: Type.STRING },
                answer: { type: Type.STRING },
                rating: { type: Type.NUMBER },
                link: { type: Type.STRING },
                imageKeyword: { type: Type.STRING, description: "A keyword for a relevant realistic photo" }
              },
              required: ["toolName", "answer", "rating", "link", "imageKeyword"]
            }
          },
          bestAnswerIndex: { type: Type.NUMBER },
          summary: { type: Type.STRING }
        },
        required: ["results", "bestAnswerIndex", "summary"]
      }
    }
  });

  try {
    // Correctly extract text from GenerateContentResponse using the .text property
    const data = JSON.parse(response.text || "{}");
    
    // Construct realistic image URLs using a high-quality placeholder service
    if (data.results) {
      data.results = data.results.map((res: any) => ({
        ...res,
        imageUrl: `https://loremflickr.com/1200/800/${encodeURIComponent(res.imageKeyword || 'technology')}?random=${Math.floor(Math.random() * 1000)}`
      }));
    }
    
    return data as SearchResponse;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Invalid response from AI engine");
  }
};