// functions/utils/whatsapp_utils.js
/* eslint-env node */

export const getUserMessage = (body) => {
    try {
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const messages = changes?.value?.messages;
      if (!messages) return null;
  
      const msg = messages[0];
      return {
        phoneNumber: msg.from,
        messageText: msg.text?.body || '',
      };
    } catch (e) {
      console.error('Failed to parse WhatsApp message', e);
      return null;
    }
  };
  
  export const sendWhatsAppReply = async (phoneNumber, text) => {
    const url = "https://graph.facebook.com/v19.0/" + process.env.WHATSAPP_PHONE_ID + "/messages";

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