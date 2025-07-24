// services/gptService.js
const axios = require('axios');
require("dotenv").config();
async function getAstroResponse(zodiac, lang = 'en') {
  const prompt = `Give today's astrological prediction in ${lang === 'hi' ? 'Hindi' : lang === 'bn' ? 'Bengali' : 'English'} for ${zodiac} in max 3 lines.`;
  const response = await axios.post('https://api.openai.com/v1/chat/completions', {
    model: 'gpt-4',
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7
  }, {
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` }
  });

  return response.data.choices[0].message.content.trim();
}
module.exports = { getAstroResponse };
