import admin from './firebase.js';

const db = admin.firestore();

export const getContext = async (userId) => {
  const doc = await db.collection('sessions').doc(userId).get();
  return doc.exists ? doc.data() : {};
};

export const updateContext = async (userId, update) => {
  await db.collection('sessions').doc(userId).set(update, { merge: true });
};

export const clearContext = async (userId) => {
  await db.collection('sessions').doc(userId).delete();
};
