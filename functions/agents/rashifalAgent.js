const { sendTextMessage, sendAudioMessage } = require("../utils/whatsapp");
const { getRashifalText } = require("../services/rashifalService");
const { generateAudio } = require("../services/ttsService");
const { updateContext } = require("../services/contextService");

exports.handle = async (from, text, context) => {
  // Detect if it's a zodiac or DOB
  if (!context.zodiac && /aries|taurus|libra|leo|scorpio|.../.test(text)) {
    context.zodiac = text;
  } else if (!context.dob && /\d{1,2}\s(oct|nov|...)/.test(text)) {
    context.dob = text;
  }

  const rashifal = await getRashifalText(context.zodiac || context.dob);
  await sendTextMessage(from, rashifal);

  const audioUrl = await generateAudio(rashifal);
  if (audioUrl) await sendAudioMessage(from, audioUrl);

  await updateContext(from, context);
};
