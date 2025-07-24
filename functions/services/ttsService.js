// services/ttsService.js
const textToSpeech = require('@google-cloud/text-to-speech');
const fs = require('fs');
const util = require('util');

 
// Check to avoid double initialization (important during hot reload or tests)
  const admin = require('./firebase');
  

 
const { getStorage } = require('firebase-admin/storage');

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

async function generateAudio(text, langCode = 'en-IN') {
  const request = {
    input: { text },
    voice: { languageCode: langCode, ssmlGender: 'NEUTRAL' },
    audioConfig: { audioEncoding: 'MP3' },
  };

  const [response] = await client.synthesizeSpeech(request);
  const filename = `/tmp/rashifal-${Date.now()}.mp3`;
  await util.promisify(fs.writeFile)(filename, response.audioContent, 'binary');
  publicUrl=uploadAudioToStorage(filename,`rashifal-${Date.now()}.mp3`)
  return publicUrl;
}

module.exports = { generateAudio };
