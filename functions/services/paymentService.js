
// services/paymentService.js
import dotenv from 'dotenv';
dotenv.config();

export const  getPaymentLink=(amount, orderId) =>{
  return `upi://pay?pa==${upi}pn=Jyotish.ai&am=${amount}&cu=INR&tn=Jyotish Report ${orderId}`;
}
 
  