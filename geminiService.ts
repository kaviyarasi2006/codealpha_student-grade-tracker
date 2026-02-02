
import { GoogleGenAI, Type } from "@google/genai";
import { Student } from "../types";

export const getAIPerformanceAnalysis = async (students: Student[]): Promise<string> => {
  if (students.length === 0) return "Add student data to generate an AI analysis.";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const studentDataText = students.map(s => `${s.name} (${s.subject}): ${s.score}`).join(", ");
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `As an educational consultant, analyze the following student grade data: ${studentDataText}. 
    Provide a professional summary of class performance, identify potential learning gaps, and suggest 3 specific interventions for students who might be struggling. Format the output in clean Markdown.`,
    config: {
      temperature: 0.7,
      maxOutputTokens: 1000,
    }
  });

  return response.text || "Unable to generate analysis at this time.";
};
