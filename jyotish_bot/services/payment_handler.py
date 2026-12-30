# bots/jyotish_bot/services/payment_handler.py
def handle_payment_link(user_number: str) -> str:
    # Simulated Razorpay payment link
    return f"https://razorpay.com/pay/astro-report-{user_number}"