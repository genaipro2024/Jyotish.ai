import { getAstroResponse } from "../services/gptService.js";
import { sendTextMessage } from "../utils/whatsapp.js";

export const handleFallback = async (from, userText) => {
  const reply = await getAstroResponse(userText);
  await sendTextMessage(from, reply);
};
