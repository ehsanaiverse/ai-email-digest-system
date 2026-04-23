// Simulated network delay
const delay = (ms) => new Promise((res) => setTimeout(res, ms))

// ── Mock Data ──────────────────────────────────────────────────────────────

export const MOCK_EMAILS = [
  {
    id: 'email_001',
    sender: 'github-noreply@github.com',
    senderName: 'GitHub',
    subject: 'Pull request #247 merged into main',
    receivedAt: '2026-04-18T14:30:00Z',
    category: 'Development',
    summary: [
      'PR #247 "Fix authentication token refresh bug" merged into main branch',
      '3 files changed: 45 additions and 12 deletions across auth.py and middleware',
      'All 47 CI/CD tests passed successfully after merge',
    ],
    body: 'Your pull request has been merged. 3 files changed with 45 additions and 12 deletions.',
  },
  {
    id: 'email_002',
    sender: 'billing@aws.amazon.com',
    senderName: 'AWS Billing',
    subject: 'Your AWS bill for March 2026 is ready',
    receivedAt: '2026-04-18T10:15:00Z',
    category: 'Finance',
    summary: [
      'AWS March 2026 bill totals $342.18',
      'EC2 instances account for 65% of cost at $222.40',
      'Auto-charge scheduled for April 20 to card ending in 4242',
    ],
    body: 'Your AWS bill for March 2026 is now available. Total: $342.18.',
  },
  {
    id: 'email_003',
    sender: 'team@notion.so',
    senderName: 'Notion',
    subject: 'Weekly digest: 5 pages updated in your workspace',
    receivedAt: '2026-04-18T08:00:00Z',
    category: 'Productivity',
    summary: [
      '5 pages updated in the LangChain project workspace this week',
      'John updated the architecture diagram and added deployment notes',
      '2 new tasks added to Q2 roadmap with April 30 deadline',
    ],
    body: 'This week in your workspace: Architecture Diagram updated, Q2 Roadmap had 2 new items added.',
  },
  {
    id: 'email_004',
    sender: 'security@google.com',
    senderName: 'Google Security',
    subject: 'New sign-in on your Google Account',
    receivedAt: '2026-04-17T22:45:00Z',
    category: 'Security',
    summary: [
      'New sign-in detected from Chrome on Linux in Karachi, Pakistan',
      'Sign-in occurred at 10:45 PM on April 17, 2026',
      'No action needed if this was you; otherwise secure your account immediately',
    ],
    body: 'We detected a new sign-in to your Google Account from Chrome on Linux.',
  },
  {
    id: 'email_005',
    sender: 'newsletter@tldr.tech',
    senderName: 'TLDR Tech',
    subject: 'TLDR: OpenAI new model, Python 3.13 released',
    receivedAt: '2026-04-17T07:30:00Z',
    category: 'Newsletter',
    summary: [
      "OpenAI's latest model achieves SOTA on MMLU and HumanEval benchmarks",
      'Python 3.13 officially released with major JIT compiler performance boost',
      'Google announces Gemini 2.5 integration into Android Studio',
    ],
    body: "Today's top tech news: OpenAI model, Python 3.13, Gemini 2.5 for Android Studio.",
  },
  {
    id: 'email_006',
    sender: 'hr@company.io',
    senderName: 'HR Team',
    subject: 'Q2 Performance Review Schedule',
    receivedAt: '2026-04-17T09:00:00Z',
    category: 'HR',
    summary: [
      'Q2 performance reviews scheduled for week of April 28 – May 2',
      'Self-assessment forms due April 25 via the HR portal',
      '1-on-1 meetings with managers will be 45 minutes; calendar invites coming soon',
    ],
    body: 'Q2 performance review cycle begins April 28. Please complete your self-assessment by April 25.',
  },
]

let mockStatus = {
  status: 'idle',
  lastRun: '2026-04-18T14:00:00Z',
  processedEmails: 6,
  automationEnabled: true,
}

let mockSlack = {
  connected: true,
  channel: '#email-digest',
  workspace: 'Ehsan-AI-Verse',
  lastPosted: '2026-04-18T14:01:22Z',
  messagesSent: 14,
}

let mockSettings = {
  digestTime: '09:00',
  maxEmails: 10,
  timezone: 'Asia/Karachi',
  slackChannel: 'email-digest',
  automationEnabled: true,
  summaryLength: 'medium',
}

const MOCK_DIGEST = `📧 *Daily Email Digest — April 18, 2026*

*1. PR #247 merged (GitHub)*
• Authentication token refresh bug fixed in main
• 45 additions, 12 deletions across 3 files
• All CI tests passing ✅

*2. AWS Bill Ready — $342.18*
• March 2026 statement is available
• EC2 accounts for 65% of costs
• Auto-charge scheduled for April 20

*3. Notion Weekly Summary*
• 5 pages updated in LangChain workspace
• Q2 roadmap has 2 new tasks (deadline: Apr 30)

*4. Google Security Alert*
• New sign-in from Karachi via Chrome on Linux
• Occurred April 17 at 10:45 PM

*5. TLDR Tech Newsletter*
• OpenAI beats MMLU benchmarks
• Python 3.13 released with JIT compiler

*6. Q2 Performance Reviews (HR)*
• Self-assessment due April 25
• Review week: April 28 – May 2`

// ── API Functions ──────────────────────────────────────────────────────────

export async function getEmails() {
  await delay(600)
  return { emails: MOCK_EMAILS, total: MOCK_EMAILS.length }
}

export async function getStatus() {
  await delay(300)
  return { ...mockStatus }
}

export async function getDigest() {
  await delay(400)
  return { digest: MOCK_DIGEST, generatedAt: '2026-04-18T14:00:00Z' }
}

export async function getSlackStatus() {
  await delay(350)
  return { ...mockSlack }
}

export async function getSettings() {
  await delay(300)
  return { ...mockSettings }
}

export async function postSettings(newSettings) {
  await delay(500)
  mockSettings = { ...mockSettings, ...newSettings }
  return { success: true, settings: mockSettings }
}

export async function runDigest() {
  await delay(3500)
  mockStatus = {
    ...mockStatus,
    status: 'idle',
    lastRun: new Date().toISOString(),
    processedEmails: MOCK_EMAILS.length,
  }
  mockSlack = { ...mockSlack, lastPosted: new Date().toISOString(), messagesSent: mockSlack.messagesSent + 1 }
  return { success: true, message: 'Digest sent to Slack successfully!' }
}

export async function refreshEmails() {
  await delay(1200)
  return { emails: MOCK_EMAILS, total: MOCK_EMAILS.length, refreshed: true }
}

export async function reconnectSlack() {
  await delay(1500)
  mockSlack = { ...mockSlack, connected: true }
  return { success: true }
}

export async function reconnectGmail() {
  await delay(1500)
  return { success: true }
}
