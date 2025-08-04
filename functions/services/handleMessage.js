// functions/services/handleMessage.js
import { getUserMessage, sendWhatsAppReply } from '../utils/whatsapp_utils.js';

 

import { getContext, updateContext } from "./contextService.js";
import { numerologyAgent } from "../agents/numerologyAgent.js";
import { rashifalAgent } from "../agents/rashifalAgent.js";
import { sendMenu, sendTextMessage } from "../utils/whatsapp.js";
const agents = {
  numerology: numerologyAgent,
  rashifal: rashifalAgent,
};
export const handleMessage = async (body, lang = "en") => {
  const messageData = getUserMessage(body);
  if (!messageData) return;

  const { phoneNumber, messageText } = messageData;

  // const context = await getContext(phoneNumber);
  // const intent = await detectIntent(messageText, context);
  // context.lastMessage = messageText;
  // context.intent = intent;
  // await updateContext(phoneNumber, context);

  // if (intent in agents) {
  //   await agents[intent].handle(phoneNumber, messageText, context);
  // } else if (["hi", "hello", "namaste"].some(w => messageText.includes(w))) {
  //   await sendMenu(phoneNumber);
  // } else {
  //   await sendTextMessage(phoneNumber, "🙏 I’m not sure how to help. Please select a service from the menu.");
  // }

  const context = await getContext(phoneNumber);
  const currentAgent = context?.activeAgent;
 
   
  if (!currentAgent) {
    if (/rashifal/i.test(messageText)) {
      updateContext(phoneNumber, { activeAgent: "rashifal" });
      return agents.rashifal(phoneNumber, messageText, lang);
    } else if (/numerology|ank jyotish/i.test(messageText)) {
      updateContext(phoneNumber, { activeAgent: "numerology" });
      return agents.numerology(phoneNumber, messageText, lang);
    } else {
      return sendTextMessage(phoneNumber, {
        en: "Please type 'rashifal' or 'numerology' to start.",
        hi: "कृपया 'rashifal' या 'numerology' टाइप करें।",
        bn: "অনুগ্রহ করে 'rashifal' বা 'numerology' টাইপ করুন।",
      }[lang]);
    }
  }

  // Continue active agent
  await agents[currentAgent](phoneNumber, messageText, lang);
   
};
