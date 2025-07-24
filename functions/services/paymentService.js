
// services/paymentService.js
require("dotenv").config();

function getPaymentLink(amount, orderId) {
  return `upi://pay?pa==${upi}pn=Jyotish.ai&am=${amount}&cu=INR&tn=Jyotish Report ${orderId}`;
}
module.exports = { getPaymentLink };
  