from dotenv import load_dotenv
import os

load_dotenv()

SLACK_BOT_TOKEN=os.getenv('SLACK_BOT_TOKEN')
GROQ_API_KEY=os.getenv('GROQ_API_KEY')
LLM_MODEL=os.getenv('LLM_MODEL', 'llama-3.3-70b-versatile')