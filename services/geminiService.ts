import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const apiKey = process.env.API_KEY;
// Safely initialize, might be undefined if key is missing (handled in UI)
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateProjectInsight = async (project: Project): Promise<string> => {
  if (!ai) {
    return "Yapay zeka analizi için API anahtarı gereklidir.";
  }

  try {
    const model = "gemini-2.5-flash";
    const prompt = `
      Sen RE/MAX Yapay Zeka ekibinin bir parçasısın.
      Aşağıdaki proje hakkında, bu teknolojinin emlak sektörünün geleceğini nasıl değiştireceğine dair 
      tek cümlelik, vizyoner, etkileyici ve Türkçe bir yorum yap.
      
      Proje Adı: ${project.title}
      Kategori: ${project.category}
      Fayda: ${project.benefit}
      
      Yorumun profesyonel ve ilham verici olsun.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Analiz oluşturulamadı.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Şu anda yapay zeka bağlantısı kurulamıyor.";
  }
};
