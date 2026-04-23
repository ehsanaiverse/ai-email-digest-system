from slack_sdk import WebClient  # Python code talk to Slack’s API
from slack_sdk.errors import SlackApiError
from dotenv import load_dotenv
import os

load_dotenv()

SLACK_BOT_TOKEN = os.getenv('SLACK_BOT_TOKEN')

# Slack connection
client = WebClient(token=SLACK_BOT_TOKEN)

def send_daily_digest(message: str):
    try:
        response = client.chat_postMessage(
            channel="email-digest",
            text=message
        )
        return response
    except SlackApiError as e:
        print("Error sending message:", e.response["error"])