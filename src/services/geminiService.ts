import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

let genAI: GoogleGenerativeAI | null = null;

export const initializeGemini = (apiKey?: string) => {
  const key = apiKey || API_KEY;
  if (key && key !== 'YOUR_API_KEY') {
    genAI = new GoogleGenerativeAI(key);
    return true;
  }
  return false;
};

export const generateContent = async (prompt: string): Promise<string> => {
  if (!genAI) {
    throw new Error('Gemini AI belum diinisialisasi. Silakan tambahkan API Key.');
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Error generating content:', error);
    throw new Error('Gagal menghasilkan konten. Pastikan API Key valid.');
  }
};

export const improveText = async (text: string): Promise<string> => {
  const prompt = `Perbaiki dan tingkatkan kualitas teks berikut untuk sebuah ebook. Pertahankan ide utama tetapi buat lebih menarik, jelas, dan profesional:\n\n${text}`;
  return generateContent(prompt);
};

export const continueText = async (text: string): Promise<string> => {
  const prompt = `Lanjutkan teks berikut dengan gaya penulisan yang sama dan relevan dengan konteks:\n\n${text}`;
  return generateContent(prompt);
};

export const summarizeText = async (text: string): Promise<string> => {
  const prompt = `Buatkan ringkasan yang jelas dan padat dari teks berikut:\n\n${text}`;
  return generateContent(prompt);
};

export const expandText = async (text: string): Promise<string> => {
  const prompt = `Kembangkan teks berikut menjadi lebih detail dan mendalam dengan menambahkan penjelasan, contoh, dan elaborasi:\n\n${text}`;
  return generateContent(prompt);
};

export const generateChapter = async (topic: string, style: string): Promise<string> => {
  const prompt = `Buatkan konten bab ebook tentang "${topic}" dengan gaya penulisan ${style}. Buat konten yang informatif, menarik, dan terstruktur dengan baik.`;
  return generateContent(prompt);
};
