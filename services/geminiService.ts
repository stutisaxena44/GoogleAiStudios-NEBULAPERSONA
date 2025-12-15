import { GoogleGenAI, Type } from "@google/genai";
import { Question, Answer, QuestionType } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy-key-for-build' });

const modelName = "gemini-2.5-flash";

export const generateQuestions = async (): Promise<Question[]> => {
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `
        You are a personality assessment engine.
        Trigger: {start_quiz: true}
        
        Generate 8 to 10 personality assessment questions.
        - **STRICTLY Multiple Choice Questions ONLY** (max 4 options).
        - **DO NOT** generate open-ended or text-input questions.
        - The tone should be modern, psychological, yet accessible.
        - Return ONLY the raw JSON array.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.INTEGER },
              text: { type: Type.STRING },
              type: { type: Type.STRING, enum: [QuestionType.MULTIPLE_CHOICE] },
              options: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING }
              }
            },
            required: ["id", "text", "type", "options"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as Question[];
  } catch (error) {
    console.error("Error generating questions:", error);
    throw error;
  }
};

export const generateReport = async (answers: Answer[]): Promise<string> => {
  try {
    const answersJson = JSON.stringify(answers, null, 2);
    
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `
        You are a world-class personality profiler.
        Trigger: {generate_report: true}
        
        Here are the user's answers to the assessment:
        ${answersJson}
        
        Analyze these answers deeply. Generate a **short, pointed, and punchy** personality report in Markdown format.
        
        Structure the report with the following sections (keep content concise):
        1. **The Archetype**: A creative name for their personality type.
        2. **The Vibe**: A 2-sentence summary of who they are. Direct and insightful.
        3. **Superpowers**: 3 bullet points of their top qualities.
        4. **Kryptonite**: 3 bullet points of potential weaknesses.
        5. **Career Path**: 3 specific career path suggestions (titles only).
        6. **Fictional Match**: A character match and one sentence explaining why.
        
        Tone: Modern, witty, and direct. Slightly mystical but grounded.
        Format: Clean Markdown. Use bolding and headers effectively. Do not wrap in JSON.
      `
    });

    return response.text || "Unable to generate report at this time.";
  } catch (error) {
    console.error("Error generating report:", error);
    throw error;
  }
};