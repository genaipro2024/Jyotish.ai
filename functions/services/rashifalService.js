import OpenAI from 'openai';
import dotenv from "dotenv";
import { askGPT } from '../utils/gpt_client.js';
dotenv.config();
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

function getZodiac(day, month) {
  const zodiacDates = [
    [20, "Capricorn"], [19, "Aquarius"], [20, "Pisces"],
    [20, "Aries"], [21, "Taurus"], [21, "Gemini"],
    [23, "Cancer"], [23, "Leo"], [23, "Virgo"],
    [23, "Libra"], [23, "Scorpio"], [22, "Sagittarius"], [22, "Capricorn"]
  ];
  return (day < zodiacDates[month][0]) ? zodiacDates[month - 1][1] : zodiacDates[month][1];
}

export const getRashifalText = async (dobStr, lang = "en") => {
   
    const date = new Date(dobStr + " 2000");
    const zodiac = getZodiac(date.getDate(), date.getMonth() + 1);

    console.log(zodiac)
    const prompt = `Give me today's horoscope for ${zodiac} in Hindi.`;
    return await askGPT(prompt,lang);
     
  
};

 