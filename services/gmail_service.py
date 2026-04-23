import os # converting binary data into text.
import base64
from email import message_from_bytes  # Python built-in module to parse raw email bytes

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow # Handles first-time Google login
from googleapiclient.discovery import build # Creates the Gmail API service object

# Define the Gmail API scope.
# readonly: app can only read emails, cannot modify or delete
SCOPES = ["https://www.googleapis.com/auth/gmail.readonly"]

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOKEN_PATH = os.path.join(BASE_DIR, "token.json")
CREDENTIALS_PATH = os.path.join(BASE_DIR, "credentials.json")

def get_gmail_service():
    """
    Authenticate with Gmail API and return the service object.
    Uses token.json (saved credentials) and credentials.json (OAuth client secrets).
    """
    creds = None

    # Step 1: Check if token.json exists (already authorized user)
    if os.path.exists(TOKEN_PATH):
        # Load credentials from file
        creds = Credentials.from_authorized_user_file(TOKEN_PATH, SCOPES)

    # Step 2: If credentials are not valid, refresh or run OAuth flow
    if not creds or not creds.valid:
        # If expired but refresh token exists, refresh automatically
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            # Run local server OAuth flow for first-time login
            # This will open a browser for Google login and permission
            flow = InstalledAppFlow.from_client_secrets_file(
                CREDENTIALS_PATH, SCOPES
            )
            creds = flow.run_local_server(port=0)

        # Save the refreshed or newly created credentials for future use
        with open(TOKEN_PATH, "w") as token_file:
            token_file.write(creds.to_json())

    # Step 3: Build the Gmail API service object
    service = build("gmail", "v1", credentials=creds)
    return service


def get_unread_emails(max_results=10):
    """
    Fetch unread emails from Gmail inbox.
    
    Returns:
        A list of dictionaries with:
        - sender: email address of sender
        - subject: email subject line
        - body: email body (plain text)
    
    Parameters:
        max_results (int): maximum number of unread emails to fetch
    """
    service = get_gmail_service()  # Authenticate and get Gmail service

    try:
        # Step 1: List unread messages (labelIds=["UNREAD"])
        results = service.users().messages().list(
            userId="me",           # 'me' refers to authenticated user
            labelIds=["UNREAD"],   # Only unread emails
            maxResults=max_results
        ).execute()

        messages = results.get("messages", [])
        email_data = []  # Will store all email info

        # Step 2: Loop through each message and fetch full details
        for msg in messages:
            msg_detail = service.users().messages().get(
                userId="me",
                id=msg["id"],
                format="raw"  # 'raw' gives full MIME email for parsing
            ).execute()

            # Step 3: Decode the raw message (base64url)
            raw_msg = base64.urlsafe_b64decode(msg_detail["raw"])
            mime_msg = message_from_bytes(raw_msg)  # Parse raw bytes into email object

            # Step 4: Extract sender and subject
            subject = mime_msg["subject"]
            sender = mime_msg["from"]

            # Step 5: Extract body
            body = ""
            if mime_msg.is_multipart():
                # Loop through parts, take the text/plain part
                for part in mime_msg.walk():
                    if part.get_content_type() == "text/plain":
                        body = part.get_payload(decode=True).decode(errors="ignore")
                        break
            else:
                # If not multipart, decode payload directly
                body = mime_msg.get_payload(decode=True).decode(errors="ignore")

            # Step 6: Append extracted info to email_data list
            email_data.append({
                "sender": sender,
                "subject": subject,
                "body": body
            })

        return email_data  # Return all unread emails as list of dicts

    except Exception as e:
        print("Error fetching emails:", e)
        return []  # Return empty list if something goes wrong