// services/intentService.js
function detectIntent(userText = "") {
    const text = userText.toLowerCase();
  
    if (["hi", "hello", "namaste"].some(word => text.includes(word))) return "greet";
    if (text.includes("rashifal")) return "rashifal_request";
    if (text.includes("numerology")) return "numerology_request";
    if (text.includes("kundli")) return "kundli_request";
  
    // Detect date/zodiac for rashifal
    const rashifalPattern = /\b(\d{1,2})\s(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i;
    const zodiacPattern = /\b(aries|taurus|gemini|cancer|leo|virgo|libra|scorpio|sagittarius|capricorn|aquarius|pisces)\b/i;
    if (rashifalPattern.test(text) || zodiacPattern.test(text)) return "rashifal_date_or_sign";
  
    // Check if numerology query (name + date)
    if (text.match(/\b[a-z]+\b.*\b\d{1,2}\s(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\s\d{4}/i)) {
      return "numerology_data";
    }
  
    return "fallback";
  }
  
  module.exports = { detectIntent };
  