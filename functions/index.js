// Root: functions/index.js
import functions from 'firebase-functions';
import express from 'express';
import { webhookHandler } from './webhookHandler.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(express.json());
app.get('/', webhookHandler);
app.post('/', webhookHandler);

export const webhook = functions.https.onRequest(app);