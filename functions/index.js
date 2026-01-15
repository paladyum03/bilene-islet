const { onCall, HttpsError } = require("firebase-functions/v2/https");
const { setGlobalOptions } = require("firebase-functions/v2");
const admin = require("firebase-admin");

setGlobalOptions({ region: "europe-west1" });

admin.initializeApp();
const db = admin.firestore();

/**
 * Callable: Güvenli ticket oluşturma
 */
exports.createTicket = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Giriş gerekli");
  }

  const { title, description, priority, customerId } = request.data || {};

  if (!title || !description || !customerId) {
    throw new HttpsError("invalid-argument", "Eksik alan");
  }

  const docRef = await db.collection("tickets").add({
    title,
    description,
    priority: priority || "medium",
    customerId,
    status: "open",
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
  });

  return {
    success: true,
    ticketId: docRef.id,
  };
});