const { OpenAI } = require("openai/index.mjs");
require("dotenv").config();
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

exports.getRashifalText = async (dobStr, lang = "en") => {
  try {
    const date = new Date(dobStr + " 2000");
    const zodiac = getZodiac(date.getDate(), date.getMonth() + 1);

    const messages = [{
      role: "system",
      content: `You are a multilingual astrologer bot that gives daily rashifal (horoscope) in ${lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Bengali'}.
Respond in the following structure:
Sign: [Zodiac ♋️]
Prediction: [1 paragraph max]
Lucky Color: [color]
Lucky Number: [number]
Tip: [a short tip of the day]
Only reply in ${lang === 'en' ? 'English' : lang === 'hi' ? 'Hindi' : 'Bengali'}. No other text.`
    }, {
      role: "user",
      content: `Give today's horoscope for ${zodiac}.`
    }];

    const chatCompletion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      temperature: 0.7
    });

    const response = chatCompletion.choices[0].message.content;

    return `🔮 *${zodiac}* – Daily Rashifal\n\n${response}`;
  } catch (err) {
    console.error("Error in Rashifal GPT:", err.message);
    return "🙏 Sorry, couldn't generate your rashifal today. Please try again.";
  }
};
