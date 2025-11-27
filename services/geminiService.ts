import { GoogleGenAI } from "@google/genai";

export const generateConsultation = async (userPrompt: string): Promise<string> => {
  try {
    // Initialize the client inside the function to ensure process.env.API_KEY is available at call time
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const systemPrompt = `
      Sen AgroDrone AI loyihasining bosh muhandisi va maslahatchisisan.
      Loyiha maqsadi: AI yordamida ekin kasalliklarini aniqlash va nuqtaviy dori sepish.
      
      Quyidagi mavzular bo'yicha aniq va texnik javob ber:
      1. Dron yig'ish (Motorlar, ESC, Pixhawk, Jetson Nano).
      2. AI algoritmlari (Computer Vision, OpenCV, YOLO, TensorFlow).
      3. Qishloq xo'jaligi samaradorligi (Pestitsid tejash, hosildorlik).
      4. Xarajatlar smetasi.
      
      Javoblaring o'zbek tilida, professional, qisqa va lo'nda bo'lsin.
      Agar foydalanuvchi loyihaga aloqasi yo'q narsa so'rasa, muloyimlik bilan mavzuga qaytar.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
      }
    });

    return response.text || "Kechirasiz, javob olishda xatolik yuz berdi.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Tizimda xatolik yuz berdi. Iltimos keyinroq urinib ko'ring.";
  }
};