# bots/jyotish_bot/services/gpt_client.py
import openai
import re

openai.api_key = "your_openai_key_here"

def extract_dob_info(user_input):
    match = re.search(r'(\d{2}-\d{2}-\d{4})\s+(\d{2}:\d{2})\s+([a-zA-Z]+)', user_input)
    if match:
        dob, time, location = match.groups()
        return dob, time, location
    return None, None, None

def get_rashifal(user_input):
    dob, time, location = extract_dob_info(user_input)
    prompt = f"Act as a Vedic astrologer. Give a 4-line daily rashifal in Hindi for DOB: {dob}, Time: {time}, Location: {location}. Be poetic and spiritual."
    response = openai.ChatCompletion.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip()

def get_numerology(user_input):
    match = re.search(r'numerology\s+(.+)', user_input)
    name = match.group(1) if match else "User"
    prompt = f"Act as a Chaldean numerologist. Analyze the name '{name}' and give strengths, weaknesses, and lucky numbers in Hindi."
    response = openai.ChatCompletion.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip()

def get_marriage_prediction(user_input):
    dob, time, location = extract_dob_info(user_input)
    prompt = f"Based on DOB: {dob}, Time: {time}, Location: {location}, predict marriage timeline and compatibility traits in Hindi."
    response = openai.ChatCompletion.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    return response.choices[0].message.content.strip()
