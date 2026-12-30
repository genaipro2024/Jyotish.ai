# bots/jyotish_bot/main.py
import os
from fastapi import FastAPI, Request
from pydantic import BaseModel
from services.gpt_client import get_rashifal, get_numerology, get_marriage_prediction
from services.pdf_report import generate_yearly_report_pdf
from services.whatsapp_api import send_whatsapp_message, send_whatsapp_media
from services.payment_handler import handle_payment_link

app = FastAPI()

class Message(BaseModel):
    from_number: str
    message: str

@app.get("/webhook")
def verify_token(hub_mode: str, hub_challenge: str, hub_verify_token: str):
    VERIFY_TOKEN = os.getenv("VERIFY_TOKEN")
    if VERIFY_TOKEN and hub_mode == "subscribe" and hub_verify_token == VERIFY_TOKEN:
        return hub_challenge
    return "Verification failed"

@app.post("/webhook")
async def whatsapp_webhook(msg: Message):
    user_input = msg.message.lower()
    number = msg.from_number

    if "rashifal" in user_input or user_input.strip() == "1":
        response = get_rashifal(user_input)
        send_whatsapp_message(number, response)

    elif "numerology" in user_input or user_input.strip() == "3":
        response = get_numerology(user_input)
        send_whatsapp_message(number, response)

    elif "marriage" in user_input or user_input.strip() == "2":
        response = get_marriage_prediction(user_input)
        send_whatsapp_message(number, response)

    elif "report" in user_input or user_input.strip() == "6":
        payment_link = handle_payment_link(number)
        send_whatsapp_message(number, f"Please complete your payment: {payment_link}")

    elif "generate report" in user_input:
        filepath = generate_yearly_report_pdf(user_input)
        send_whatsapp_media(number, filepath)

    else:
        send_whatsapp_message(number, "\ud83d\ude4f Welcome to AI Jyotish Bot \ud83d\udd2e\n1. Daily Rashifal\n2. Love / Marriage Prediction\n3. Name Numerology\n4. Business Advice\n5. Lucky Number\n6. Yearly Report (\u20b999)\nType 1–6 or your query.\n\nTo get rashifal, type: rashifal 01-01-1990 09:30 delhi")

    return {"status": "ok"}
