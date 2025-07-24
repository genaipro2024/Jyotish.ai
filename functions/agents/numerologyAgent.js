const { sendTextMessage } = require("../utils/whatsapp");

exports.handleNumerology = async (from, userText) => {
  // Replace with actual numerology GPT-based service if needed
  const response = `🧮 Numerology result for: ${userText}\n\n✨ Life Path: 7\n🔮 Personality: Creative, Spiritual`;
  await sendTextMessage(from, response);
};
