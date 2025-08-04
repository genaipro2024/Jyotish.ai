import OpenAI from 'openai';

import dotenv from 'dotenv';
dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const askGPT = async (prompt, lang) => {
  const messages = [{
    role: "system",
    content: `You are a multilingual astrologer. Only reply in ${lang}. Respond with:
Sign: ♋️
Prediction:
Lucky Color:
Lucky Number:
Tip of the day:`
  }, {
    role: "user",
    content: prompt
  }];

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages
  });

  return res.choices[0].message.content.trim();
};

export const askNeumerologist = async (prompt, lang) => { 
 
  const messages= [
  { role: "system", content: "You are a professional Vedic numerologist. Always respond based on static numerology principles. Do not mention your training data or AI limitations." },
  { role: "user", content: prompt }
]

  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages
  });

  return res.choices[0].message.content.trim();
};


