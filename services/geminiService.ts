
import { GoogleGenAI, Type } from "@google/genai";
import { Weather, Stressor, Result } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateEncouragement = async (weather: Weather, stressor: Stressor): Promise<Result> => {
  try {
    const prompt = `당신은 전일고등학교 학생들의 마음을 보듬어주는 따뜻한 심리 상담가입니다. 한 남학생이 오늘 자신의 '마음 날씨'를 '${weather}'라고 표현했고, '${stressor}' 때문에 힘들어하고 있습니다. 이 학생을 위해 1) 진심이 담긴 따뜻한 응원 메시지 (1~2문장)와 2) 스트레스를 해소할 수 있는 구체적이고 실질적인 대처 전략 2~3가지를 JSON 형식으로 제공해주세요.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            encouragement: {
              type: Type.STRING,
              description: "학생을 위한 따뜻한 응원 메시지.",
            },
            strategies: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: "스트레스 대처를 위한 실질적인 전략 목록.",
            },
          },
          required: ["encouragement", "strategies"],
        },
      },
    });
    
    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Error generating encouragement:", error);
    throw new Error("Failed to generate message from Gemini API.");
  }
};
