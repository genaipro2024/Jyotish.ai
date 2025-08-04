import { askGPT ,askNeumerologist} from '../services/gptService.js';
import { generateAudio } from '../services/ttsService.js';
import { sendTextMessage, sendAudioMessage } from '../utils/whatsapp.js';
import { getContext, updateContext, clearContext } from '../services/contextService.js';
import { calculateNumerology } from '../utils/numerologyEngine.js';
export const numerologyAgent = async (from, message, lang = "en") => {
  const context = await getContext(from);

  if (!context.step) {
    await sendTextMessage(from, {
      en: "Whose numerology would you like? (e.g., me, my daughter)",
      hi: "किसका अंक ज्योतिष चाहिए? (जैसे कि मैं, मेरी बेटी)",
      bn: "কার নামাঙ্ক বিদ্যা দেখতে চান? (যেমন আমি, আমার মেয়ে)"
    }[lang]);
    return updateContext(from, { step: "relation" });
  }

  if (context.step === "relation") {
    await updateContext(from, { relation: message, step: "name" });
    await sendTextMessage(from, {
      en: "What is the full name?",
      hi: "उनका पूरा नाम क्या है?",
      bn: "তাদের পুরো নাম কী?"
    }[lang]);
    return;
  }

  if (context.step === "name") {
    await updateContext(from, { name: message, step: "dob" });
    await sendTextMessage(from, {
      en: "What is the date of birth? (DD-MM-YYYY)",
      hi: "उनकी जन्म तिथि क्या है? (DD-MM-YYYY)",
      bn: "তাদের জন্ম তারিখ কী? (DD-MM-YYYY)"
    }[lang]);
    return;
  }

  if (context.step === "dob") {
    await updateContext(from, { dob: message, step: "done" });



    const result = calculateNumerology(context.name, message);
    const gptPrompt = `
    You are a Vedic Numerologist. Explain the numerology report for:

    Name: ${result.name}
    DOB: ${result.dob}
    Life Path Number: ${result.lifePath.number} - ${result.lifePath.meaning}
    Destiny Number: ${result.destiny.number} - ${result.destiny.meaning}
    Personality Number: ${result.personality.number} - ${result.personality.meaning}

    Give it as a beautiful spiritual reading in ${lang} (e.g., Hindi/Bengali/English). Don't mention numbers only, explain meanings.
    `;

    //const prediction = await askNeumerologist(gptPrompt, lang);
    const prompt = `
      You are a Vedic Numerology expert. Based on the inputs (name, date of birth), generate a detailed numerology reading including:
      - Life Path Number
      - Destiny Number
      - Personality Traits
      - Lucky Number
      - Guidance

      Use fixed numerology principles. Do not mention AI knowledge cutoffs or data recency. Avoid disclaimers. Language: ${lang}.
      Details:
      Name: ${context.name}
      DOB: ${message}
      Relation: ${context.relation}
      `;
     console.log(prompt) 

    const prediction = await askNeumerologist(prompt, lang); 

    await sendTextMessage(from, prediction);
    const audio = await generateAudio(prediction, lang);
    if (audio) await sendAudioMessage(from, audio);

    await clearContext(from);
    return;
  }

  // Fallback if stuck
  await clearContext(from);
  await sendTextMessage(from, {
    en: "Let's start over. Please type 'rashifal' or 'numerology' to start.?",
     
  }[lang]);
  //await updateContext(from, { step: "relation" });
};
