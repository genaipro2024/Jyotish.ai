const admin = require('firebase-admin');

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    storageBucket: "vyapariai.firebasestorage.app" 
  });
}

module.exports = admin;