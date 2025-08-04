// services/ttsService.js
import textToSpeech from '@google-cloud/text-to-speech';
import fs from 'fs';
import util from 'util';

 
// Check to avoid double initialization (important during hot reload or tests)
import admin from './firebase.js';
  

 
import { getStorage } from 'firebase-admin/storage';

async function uploadAudioToStorage(localPath, filename) {
  const bucket = admin.storage().bucket();
  const destination = `audio/${filename}`;
  await bucket.upload(localPath, {
    destination,
    public: true,
    metadata: {
      contentType: 'audio/mpeg',
    }
  });
  const publicUrl = `https://storage.googleapis.com/${bucket.name}/${destination}`;
  return publicUrl;
}

const client = new textToSpeech.TextToSpeechClient();

export const generateAudio= async(text, langCode = 'en-IN')=> {
  const request = {
    input: { text },
    
     voice: {
      languageCode: langCode === "hi" ? "hi-IN" : langCode === "bn" ? "bn-IN" : "en-IN",
      ssmlGender: "FEMALE",
    },
    audioConfig: { audioEncoding: 'MP3' },
  };

  const [response] = await client.synthesizeSpeech(request);
  const filename = `/tmp/rashifal-${Date.now()}.mp3`;
  await util.promisify(fs.writeFile)(filename, response.audioContent, 'binary');
  let publicUrl=uploadAudioToStorage(filename,`rashifal-${Date.now()}.mp3`)
  return publicUrl;
}

 
