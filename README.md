# AI Email Digest System

> An automated email digest system that fetches unread emails, summarizes them using AI, and delivers a daily digest directly to your Slack channel.

## Overview

The AI Email Digest System is designed to significantly reduce email overload and automate your daily reading workflow. It securely connects to your Gmail account, extracts unread messages, and leverages the power of LangChain combined with Groq (for fast LLM inference) or Ollama (for local execution) to generate concise 2-3 bullet point summaries for each email. The final digest is then pushed to a designated Slack channel, keeping you informed without ever having to open your inbox.

## Features

* **Automated Email Fetching:** Securely retrieves unread emails using the official Gmail API via OAuth2.
* **AI-Powered Summarization:** Condenses lengthy emails into highly readable 2-3 bullet points using LangChain and Groq.
* **Slack Integration:** Delivers the aggregated daily digest straight to your team or personal Slack channel.
* **Extensible & Modular:** Clean architecture that makes it easy to swap out LLM providers or notification endpoints.

## Tech Stack

* **Python:** Core programming language.
* **Gmail API (OAuth2):** Secure, authenticated inbox access.
* **LangChain:** Framework for chaining LLM operations.
* **Groq (LLM):** High-speed LLM inference for generating summaries.
* **Slack API:** Webhook-based integration for digest delivery.

## Project Structure

```text
email_digest_system/
├── app.py                  # Orchestrates the entire workflow
├── requirements.txt        # Python dependencies
├── .env                    # Environment variables configuration
├── .gitignore              # Git ignore rules
├── credentials.json        # Google API credentials
├── token.json              # Saved Google API token
├── frontend/               # React/Vite-based UI dashboard
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/                # Frontend source code
│       ├── App.jsx
│       ├── main.jsx
│       ├── index.css
│       ├── api/            # API interaction logic
│       ├── components/     # Reusable UI components
│       └── pages/          # React views/pages
├── services/
│   ├── gmail_service.py    # Handles Gmail authentication and fetching unread emails
│   ├── summarizer.py       # Generates 2-3 bullet summaries using LangChain and Groq
│   └── slack_service.py    # Sends the formatted digest directly to Slack
└── utils/
    └── config.py           # Centralized configuration and environment variable management
```

## Setup Instructions

Follow these step-by-step instructions to get the AI Email Digest System running locally.

**1. Clone the repository**
```bash
git clone https://github.com/ehsanaiverse/ai-email-digest-system.git
cd ai-email-digest-system
```

**2. Create a virtual environment**
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows, use: venv\Scripts\activate
```

**3. Install dependencies**
```bash
pip install -r requirements.txt
```

**4. Setup Gmail API credentials**
* Go to the [Google Cloud Console](https://console.cloud.google.com/).
* Create a new project and enable the **Gmail API**.
* Configure the OAuth consent screen and create an **OAuth 2.0 Client ID** (Desktop application).
* Download the credentials JSON file, rename it to `credentials.json`, and place it in the root directory.

**5. Setup Slack Webhook**
* Go to the [Slack API Dashboard](https://api.slack.com/apps) and create a new app.
* Enable **Incoming Webhooks** and create a new webhook for your workspace/channel.
* Copy the Webhook URL for the `.env` file.

**6. Configure Environment Variables**
See the Environment Variables section below.

**7. Run the App**
```bash
python app.py
```
*Note: On the first run, a browser window will open asking you to authenticate with your Google account. This will generate a `token.json` file for future authentications.*

## Environment Variables

Create a `.env` file in the root directory and populate it with the following required variables:

```env
# Google Credentials
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# LLM Configuration
GROQ_API_KEY=your_groq_api_key_here

# Slack Configuration
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
```

## How It Works

1. **Fetch:** `gmail_service.py` authenticates with Google using OAuth2 and retrieves the content of unread emails.
2. **Summarize:** `summarizer.py` passes the email content to Groq via LangChain, instructing the LLM to extract the core message into 2-3 succinct bullet points.
3. **Notify:** `slack_service.py` formats these summaries into a clean layout and dispatches the digest to your configured Slack channel via webhook.
4. **Orchestrate:** `app.py` ties all these services together in a single, executable pipeline.

## Usage

**Manual Execution:**
Simply run the script whenever you want a digest:
```bash
python app.py
```

**Automated Scheduling (Cron):**
To run the digest every weekday at 8:00 AM, you can add a cron job:
```bash
crontab -e
```
Add the following line (adjusting paths to your setup):
```bash
0 8 * * 1-5 cd /path/to/email_di && /path/to/email_di/venv/bin/python app.py
```

## Example Output

**Sample Summarized Email:**
> **Subject:** Project Alpha Weekly Update
> * The frontend deployment is completed and deployed to staging.
> * Database migration is scheduled for this Thursday at 2 AM.
> * Please review the updated Figma designs before Friday's sync.

**Sample Slack Message:**
> 📧 **Daily Email Digest**
> 
> 🔹 **From:** John Doe (john@example.com)
> **Subject:** Project Alpha Weekly Update
> • The frontend deployment is completed and deployed to staging.
> • Database migration is scheduled for this Thursday at 2 AM.
> • Please review the updated Figma designs before Friday's sync.
> 
> 🔹 **From:** GitHub Alerts (alerts@github.com)
> **Subject:** 2 New Vulnerabilities Found
> • Dependabot identified 2 critical vulnerabilities in `requests` package.
> • Action required: Bump version to 2.31.0 to resolve security issues.

## Future Improvements

* **UI Dashboard:** Implement a React-based frontend to monitor the system status and configure settings dynamically.
* **Email Filtering:** Add capabilities to filter out newsletters, promotional emails, or specific senders.
* **Priority Tagging:** Instruct the LLM to tag emails by urgency for better prioritization.
