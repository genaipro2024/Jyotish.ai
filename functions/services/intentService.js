/* // services/intentService.js
export const detectIntent =   (messageText, context) => {
   
const currentAgent = context?.activeAgent;
const intent = { activeAgent: "rashifal", }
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
  }
   */
   