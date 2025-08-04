// functions/utils/gpt_client.js
import OpenAI from 'openai';
import dotenv from "dotenv";
dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const askGPT = async (prompt, lang) => {
    const language = lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Bengali';
  
    const messages = [
      {
        role: "system",
        content: `You are a multilingual astrologer bot that gives daily rashifal (horoscope) in ${language}.
  Respond in the following structure:
  Sign: [Zodiac ♋️]
  Prediction: [1 paragraph max]
  Lucky Color: [color]
  Lucky Number: [number]
  Tip: [a short tip of the day]
  Only reply in ${language}. No other text.`,
      },
      {
        role: "user",
        content: prompt,
      },
    ];
  
    try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages,
      });
  
      const result = response.choices?.[0]?.message?.content?.trim() || "";
      console.log(result);
      return result;
  
    } catch (error) {
      console.error("askGPT Error:", error);
      return "⚠️ Sorry, something went wrong while fetching your rashifal.";
    }
  };
  