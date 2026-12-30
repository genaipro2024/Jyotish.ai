# bots/jyotish_bot/services/pdf_report.py
from fpdf import FPDF
from .gpt_client import extract_dob_info
import openai

openai.api_key = "your_openai_key_here"

def generate_yearly_report_pdf(user_input):
    dob, time, location = extract_dob_info(user_input)
    prompt = f"Generate a 2-page Hindi astrology yearly prediction for DOB: {dob}, Time: {time}, Location: {location}. Include sections on career, love, health, remedies, and luck."
    response = openai.ChatCompletion.create(
        model="gpt-4o",
        messages=[{"role": "user", "content": prompt}]
    )
    content = response.choices[0].message.content.strip()

    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", size=12)
    for line in content.split('\n'):
        pdf.multi_cell(0, 10, line)

    filepath = f"yearly_report_{dob}.pdf"
    pdf.output(filepath)
    return filepath