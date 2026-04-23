from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq
from dotenv import load_dotenv
import os

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    temperature=0.1,  # Lower = more consistent, factual summaries
    api_key=os.getenv("GROQ_API_KEY")
)

def summarize_email(email_body: str) -> str:
    """
    Summarize email body into 2-3 bullet points using Groq.
    """
    prompt_template = ChatPromptTemplate.from_messages([
        (
            "system",
            (
                "You are an expert email assistant. Your job is to extract the most "
                "important information from emails quickly and clearly. "
                "Always respond with ONLY 2-3 bullet points. "
                "Each bullet must be one concise sentence. "
                "Do not include greetings, filler text, or any explanation — just the bullets."
            )
        ),
        (
            "human",
            (
                "Summarize the key points of this email:\n\n"
                "---\n"
                "{email_content}\n"
                "---\n\n"
                "Respond with 2-3 bullet points only."
            )
        )
    ])

    # Truncate email body to prevent exceeding Groq TPM token limits
    if len(email_body) > 6000:
        email_body = email_body[:6000] + "\n\n[Message truncated due to length...]"

    chain = prompt_template | llm
    response = chain.invoke({"email_content": email_body})
    return response.content