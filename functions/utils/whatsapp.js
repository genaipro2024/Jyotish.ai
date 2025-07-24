const axios = require("axios");
require("dotenv").config();
const WHATSAPP_TOKEN = process.env.WHATSAPP_TOKEN;
const WHATSAPP_API_URL = "https://graph.facebook.com/v18.0/" + process.env.WHATSAPP_PHONE_ID + "/messages";

exports.sendTextMessage = async (to, text) => {
  return axios.post(WHATSAPP_API_URL, {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: { body: text }
  }, {
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    }
  });
};

exports.sendAudioMessage = async (to, audioUrl) => {
  return axios.post(WHATSAPP_API_URL, {
    messaging_product: "whatsapp",
    to,
    type: "audio",
    audio: { link: audioUrl }
  }, {
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    }
  });
};

exports.sendMenu = async (to) => {
  return axios.post(WHATSAPP_API_URL, {
    messaging_product: "whatsapp",
    to,
    type: "interactive",
    interactive: {
      type: "button",
      body: {
        text: "🙏 Welcome to *Jyotish.ai*! Please choose a service:"
      },
      action: {
        buttons: [
          { type: "reply", reply: { id: "rashifal", title: "🔮 Daily Rashifal" } },
          { type: "reply", reply: { id: "numerology", title: "🧮 Numerology" } },
          { type: "reply", reply: { id: "kundli", title: "📜 Kundli" } }
        ]
      }
    }
  }, {
    headers: {
      Authorization: `Bearer ${WHATSAPP_TOKEN}`,
      "Content-Type": "application/json"
    }
  });
};
