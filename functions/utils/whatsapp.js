import axios from "axios";
import dotenv from 'dotenv';
dotenv.config();

export const sendTextMessage = async (phoneNumber, text) => {
  const url = "https://graph.facebook.com/v19.0/" + process.env.WHATSAPP_PHONE_ID + "/messages";
  console.log(phoneNumber)
  //const url = 'https://graph.facebook.com/v19.0/YOUR_PHONE_NUMBER_ID/messages';
  await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: phoneNumber,
      text: { body: text }
    })
  });
};

export const sendAudioMessage = async (to, audioUrl) => {
  const url = "https://graph.facebook.com/v19.0/" + process.env.WHATSAPP_PHONE_ID + "/messages";
  return axios.post(url, {
    messaging_product: "whatsapp",
    to,
    type: "audio",
    audio: { link: audioUrl }
  }, {
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
      'Content-Type': 'application/json'
    }
  });
};

export const sendMenu = async (to) => {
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
