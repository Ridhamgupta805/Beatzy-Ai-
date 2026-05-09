import { GoogleGenAI, Modality } from "@google/genai";

// Initialize AI from frontend safely as per skill
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const aiService = {
  /**
   * Generate 30s music clip using Lyria
   */
  async generateMusic(prompt: string) {
    try {
      const response = await ai.models.generateContentStream({
        model: "lyria-3-clip-preview",
        contents: prompt,
        config: {
          responseModalities: [Modality.AUDIO]
        }
      });

      let audioBase64 = "";
      let lyrics = "";
      let mimeType = "audio/wav";

      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;
        for (const part of parts) {
          if (part.inlineData?.data) {
            if (!audioBase64 && part.inlineData.mimeType) {
              mimeType = part.inlineData.mimeType;
            }
            audioBase64 += part.inlineData.data;
          }
          if (part.text && !lyrics) {
            lyrics = part.text;
          }
        }
      }

      if (!audioBase64) throw new Error("No audio data received");

      const binary = atob(audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeType });
      return {
        url: URL.createObjectURL(blob),
        lyrics
      };
    } catch (error) {
      console.error("Music Generation Error:", error);
      throw error;
    }
  },

  /**
   * AI Assistant Chat
   */
  async chat(message: string, history: { role: 'user' | 'assistant', content: string }[]) {
    try {
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are the Beatzy AI Music Assistant. 
          Your goal is to help creators:
          - Write lyrics & melodies
          - Suggest song names & themes
          - Give marketing advice (captions, tags)
          - Analyze trends.
          Keep responses concise, creative, and futuristic. Use emojis relevant to music 🎵.`
        }
      });

      // Simple implementation: send the current message
      // In a full app, we'd pass history to preserve context
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: message
      });

      return response.text;
    } catch (error) {
      console.error("Chat Error:", error);
      throw error;
    }
  },

  /**
   * AI Vocal Synthesis (TTS)
   */
  async generateVocals(text: string, voice: 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr' = 'Kore') {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
          },
        },
      });

      const parts = response.candidates?.[0]?.content?.parts;
      const audioPart = parts?.find(p => p.inlineData?.data);
      const base64Audio = audioPart?.inlineData?.data;

      if (!base64Audio) {
        console.error("Gemini Response Parts:", JSON.stringify(parts, null, 2));
        throw new Error("No vocal data received");
      }
      
      const binary = atob(base64Audio);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      
      const mimeType = audioPart?.inlineData?.mimeType || 'audio/mpeg';
      const blob = new Blob([bytes], { type: mimeType });
      return URL.createObjectURL(blob);
    } catch (error) {
      console.error("Vocal Generation Error:", error);
      throw error;
    }
  }
};
