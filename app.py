from services.gmail_service import get_unread_emails
from services.summarizer import summarize_email
from services.slack_service import send_daily_digest

if __name__ == "__main__":
    emails = get_unread_emails(10)

    if not emails:
        print("No unread emails found.")
    else:
        digest_message = "Daily Email Digest\n"

        for i, email in enumerate(emails, 1):
            summary = summarize_email(email["body"])

            digest_message += f"Email {i}\n"
            digest_message += f"From: {email['sender']}\n"
            digest_message += f"Subject: {email['subject']}\n"
            digest_message += f"{summary}\n\n"

        send_daily_digest(digest_message)
        print("Daily digest sent to Slack successfully!")