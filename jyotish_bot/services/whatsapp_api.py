# bots/jyotish_bot/services/whatsapp_api.py
import requests
import os
from dotenv import load_dotenv

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
openai.api_key = OPENAI_API_KEY
WHATSAPP_TOKEN = "your_whatsapp_token"
PHONE_NUMBER_ID = "your_phone_number_id"

def send_whatsapp_message(number: str, message: str):
    url = f"https://graph.facebook.com/v19.0/{PHONE_NUMBER_ID}/messages"
    headers = {
        "Authorization": f"Bearer {WHATSAPP_TOKEN}",
        "Content-Type": "application/json"
    }
    payload = {
        "messaging_product": "whatsapp",
        "to": number,
        "type": "text",
        "text": {"body": message}
    }
    response = requests.post(url, headers=headers, json=payload)
    print("Sent:", response.status_code, response.text)

def send_whatsapp_media(number: str, file_path: str):
    # Simulated - actual media sending requires uploading first
    print(f"Sending PDF to {number}: {file_path}")