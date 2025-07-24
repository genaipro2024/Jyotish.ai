const { onRequest } = require("firebase-functions/v2/https");
require("dotenv").config();

const { detectIntent } = require("./services/intentService");
const { getContext, updateContext } = require("./services/contextService");
const numerologyAgent = require("./agents/numerologyAgent");
const rashifalAgent = require("./agents/rashifalAgent");
const { sendMenu, sendTextMessage } = require("./utils/whatsapp");

const VERIFY_TOKEN = "dokanai_verify_token";

const agents = {
  numerology: numerologyAgent,
  rashifal: rashifalAgent,
};

exports.webhook = onRequest(
  {
    region: "us-central1",
    timeoutSeconds: 60,
    memory: "512MiB",
  },
  async (req, res) => {
    if (req.method === "GET") {
      const { "hub.verify_token": token, "hub.challenge": challenge } = req.query;
      if (token === VERIFY_TOKEN) return res.status(200).send(challenge);
      return res.status(403).send("Forbidden");
    }

    if (req.method === "POST") {
      try {
        const message = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
        const from = message?.from;
        const text = message?.text?.body?.toLowerCase();

        if (!message || !from) return res.sendStatus(200);

        const context = await getContext(from);
        const intent = await detectIntent(text, context);
        context.lastMessage = text;
        context.intent = intent;
        await updateContext(from, context);

        if (intent in agents) {
          await agents[intent].handle(from, text, context);
        } else if (["hi", "hello", "namaste"].some(w => text.includes(w))) {
          await sendMenu(from);
        } else {
          await sendTextMessage(from, "🙏 I’m not sure how to help. Please select a service from the menu.");
        }

        return res.sendStatus(200);
      } catch (err) {
        console.error("Webhook error:", err);
        return res.sendStatus(500);
      }
    }
  }
);
