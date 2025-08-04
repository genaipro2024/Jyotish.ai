
import { askGPT } from '../services/gptService.js';
import { generateAudio } from '../services/ttsService.js';
import { sendTextMessage, sendAudioMessage } from '../utils/whatsapp.js';
import { getContext, updateContext, clearContext } from "../services/contextService.js";

export const rashifalAgent = async (from, message, lang = "en") => {
  const context = await getContext(from); // ✅ FIXED: use await here

  // Step 1: Ask for relation if not provided
  if (!context.step) {
    await updateContext(from, { step: "relation" });
    return sendTextMessage(from, {
      en: "🔮 Who is this rashifal for? (e.g., me, my wife, my son)",
      hi: "🔮 यह राशिफल किसके लिए है? (जैसे कि मैं, मेरी पत्नी, मेरा बेटा)",
      bn: "🔮 এই রাশিফল কার জন্য? (যেমন আমি, আমার স্ত্রী, আমার ছেলে)"
    }[lang]);
  }

  // Step 2: Save relation
  if (context.step === "relation") {
    await updateContext(from, { relation: message, step: "dob" });
    return sendTextMessage(from, {
      en: "📅 What is the date of birth? (DD-MM-YYYY)",
      hi: "📅 उनकी जन्म तिथि क्या है? (DD-MM-YYYY)",
      bn: "📅 তাদের জন্ম তারিখ কী? (DD-MM-YYYY)"
    }[lang]);
  }

  // Step 3: Save DOB and fetch rashifal
  if (context.step === "dob") {
    await updateContext(from, { dob: message, step: "done" });

    const prompt = `Give today's horoscope in ${lang} for ${context.relation}, born on ${message}. Include zodiac sign, prediction, lucky color, lucky number, and a daily tip. Be brief and engaging.`;
    const prediction = await askGPT(prompt, lang);

    await sendTextMessage(from, prediction);

    const audio = await generateAudio(prediction, lang);
    if (audio) await sendAudioMessage(from, audio);

    await clearContext(from); // ✅ Clear after success
    return;
  }

  // In case step is "done" or unknown, reset
  await clearContext(from);
  return sendTextMessage(from, {
    en: "Let's start over. Please type 'rashifal' or 'numerology' to start.?",
    hi: "आइए फिर से शुरू करें। यह राशिफल किसके लिए है?",
    bn: "আসুন আবার শুরু করি। এই রাশিফল কার জন্য?"
  }[lang]);
};


