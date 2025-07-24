// services/contextService.js


const admin = require('./firebase');
 
const db = admin.firestore();

const CONTEXT_COLLECTION = "user_sessions";

exports.getContext = async (userId) => {
  const doc = await db.collection(CONTEXT_COLLECTION).doc(userId).get();
  return doc.exists ? doc.data() : {};
};

exports.updateContext = async (userId, newContext) => {
  await db.collection(CONTEXT_COLLECTION).doc(userId).set(newContext, { merge: true });
};

exports.clearContext = async (userId) => {
  await db.collection(CONTEXT_COLLECTION).doc(userId).delete();
};
