import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeSymptoms(symptoms: Record<string, boolean | number>, spiralScore: number) {
  const prompt = `
    You are a medical information assistant. A user has completed a preliminary Parkinson's disease screening.
    
    Symptom Questionnaire Results:
    ${Object.entries(symptoms).map(([key, value]) => `- ${key}: ${value}`).join('\n')}
    
    Spiral Drawing Test Score (0-100, where 100 is perfect): ${spiralScore.toFixed(1)}
    
    Based on these preliminary results, provide a brief, supportive, and informative summary.
    
    CRITICAL: 
    1. Start with a clear medical disclaimer: "This is NOT a medical diagnosis. These results are for informational purposes only."
    2. Suggest that if they have concerns, they should see a neurologist or primary care physician.
    3. Explain what the results might indicate in general terms (e.g., "A lower spiral score might suggest some motor control challenges").
    4. Keep the tone calm and professional.
    5. Do not give a definitive "Yes" or "No" for Parkinson's.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "Unable to generate analysis at this time.";
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return "An error occurred while analyzing the results. Please consult a medical professional.";
  }
}
