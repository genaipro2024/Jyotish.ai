// functions/webhookHandler.js
import { handleMessage } from './services/handleMessage.js';

export const webhookHandler = async (req, res) => {
    if (req.method === 'GET') {
        console.log('Webhook verification request received:', req.query);
      
        const VERIFY_TOKEN = 'dokanai_verify_token';
        const mode = req.query['hub.mode'];
        const token = req.query['hub.verify_token'];
        const challenge = req.query['hub.challenge'];
      
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
          console.log('Webhook verified');
          return res.status(200).send(challenge);
        }
      
        console.warn('Webhook verification failed');
        return res.sendStatus(403);
      } else if (req.method === 'POST') {
    await handleMessage(req.body);
    return res.sendStatus(200);
  } else {
    return res.sendStatus(405);
  }
};