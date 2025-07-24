const { getAstroResponse } = require("../services/gptService");
const { sendTextMessage } = require("../utils/whatsapp");

exports.handleFallback = async (from, userText) => {
  const reply = await getAstroResponse(userText);
  await sendTextMessage(from, reply);
};
