
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from '../types';

export const analyzePatientRequest = async (message: string): Promise<AIAnalysisResult> => {
  if (!process.env.API_KEY) {
    console.error("API_KEY environment variable not set.");
    return {
      intent: 'ERROR',
      suggestedReply: 'API Key is not configured. Please check the environment setup.',
      urgency: 'MEDIUM',
    };
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-2.5-flash';

  const schema = {
    type: Type.OBJECT,
    properties: {
      intent: {
        type: Type.STRING,
        description: 'The patient\'s primary intent.',
        enum: ['BOOKING', 'INQUIRY', 'CANCELLATION', 'OTHER'],
      },
      patientName: {
        type: Type.STRING,
        description: 'The name of the patient, if mentioned.',
      },
      doctorName: {
        type: Type.STRING,
        description: 'The name of the doctor, if mentioned.',
      },
      requestedDate: {
        type: Type.STRING,
        description: 'The requested date or time frame (e.g., "next Tuesday morning").',
      },
      reason: {
        type: Type.STRING,
        description: 'The reason for the visit.',
      },
      suggestedReply: {
        type: Type.STRING,
        description: 'A polite and helpful reply to send back to the patient.',
      },
      urgency: {
        type: Type.STRING,
        description: 'Assessed urgency of the request.',
        enum: ['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY'],
      },
    },
    required: ['intent', 'suggestedReply', 'urgency'],
  };

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `You are an expert medical receptionist AI. Analyze the following patient message received via phone or WhatsApp. Your primary goal is to protect patient privacy and provide smart, structured information for the human receptionist. Extract key information and classify the request. Your response MUST be a valid JSON object. Message: "${message}"`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error calling or parsing Gemini API:", error);
    return {
      intent: 'ERROR',
      suggestedReply: 'Sorry, I could not process that request due to an internal error. Please review it manually.',
      urgency: 'MEDIUM',
    };
  }
};
