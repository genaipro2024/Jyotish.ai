export const getLangText = (key, lang) => {
  const dict = {
    daily_rashifal: {
      en: "🪔 Your Daily Horoscope",
      hi: "🪔 आपकी दैनिक राशिफल",
      bn: "🪔 আপনার দৈনিক রাশিফল"
    }
  };
  return dict[key]?.[lang] || dict[key]?.en || '';
};
