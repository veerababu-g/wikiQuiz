
import { GoogleGenAI, Type } from "@google/genai";
import { QuizData, Difficulty } from "../types";

// In a real production app, scraping would happen on the backend.
// Here we ask Gemini to analyze the URL content based on its knowledge.
// For the most accurate results, we instruct the model to simulate 
// having read the Wikipedia page.

export const generateQuizFromUrl = async (url: string): Promise<QuizData> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Please analyze the following Wikipedia article: ${url}. 
    Simulate scraping its content and generate a comprehensive quiz. 
    Ensure you include a short summary, key entities (people, orgs, locations), 
    major sections, and a list of 7-10 high-quality multiple-choice questions. 
    Each question should have 4 unique options (A-D) and one correct answer that matches exactly one of the options.
    Also suggest 3-5 related Wikipedia topics.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          key_entities: {
            type: Type.OBJECT,
            properties: {
              people: { type: Type.ARRAY, items: { type: Type.STRING } },
              organizations: { type: Type.ARRAY, items: { type: Type.STRING } },
              locations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["people", "organizations", "locations"]
          },
          sections: { type: Type.ARRAY, items: { type: Type.STRING } },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING }, minItems: 4, maxItems: 4 },
                answer: { type: Type.STRING },
                difficulty: { type: Type.STRING, enum: ["easy", "medium", "hard"] },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "answer", "difficulty", "explanation"]
            }
          },
          related_topics: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "summary", "key_entities", "sections", "quiz", "related_topics"]
      }
    }
  });

  const rawJson = JSON.parse(response.text || '{}');
  
  return {
    ...rawJson,
    id: Math.random().toString(36).substr(2, 9),
    url,
    timestamp: Date.now()
  };
};
