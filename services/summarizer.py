import re


def summarize_email(email_body: str) -> str:
    """
    Lightweight fallback summarizer that returns 1-3 concise bullet points.
    Avoids external LLM dependencies so the app runs without LangChain/Groq.
    """
    if not email_body:
        return "• (No content to summarize)"

    # Truncate very long emails to keep processing fast
    if len(email_body) > 6000:
        email_body = email_body[:6000] + "\n\n[Message truncated due to length...]"

    # Clean up the text: remove excessive whitespace, decode common escape chars
    email_body = re.sub(r'\s+', ' ', email_body).strip()

    # Split text into sentences using simple punctuation rules
    sentences = re.split(r'(?<=[.!?])\s+', email_body)
    sentences = [s.strip() for s in sentences if s.strip()]

    if not sentences:
        return "• (No content to summarize)"

    # Prefer longer sentences (likely more informative), but keep original order
    # Pick up to 3 sentences
    sorted_by_length = sorted(sentences, key=lambda s: -len(s))
    top = sorted_by_length[:3]
    top_in_original_order = sorted(top, key=lambda s: sentences.index(s))

    # Format each bullet with proper bullet point character
    bullets = []
    for s in top_in_original_order:
        # Collapse whitespace and trim
        one_line = " ".join(s.split())
        # Trim to one sentence if it contains multiple clauses separated by semicolons
        if ';' in one_line:
            one_line = one_line.split(';')[0].strip()
        # Limit bullet length for readability
        if len(one_line) > 120:
            one_line = one_line[:117] + "..."
        bullets.append(f"• {one_line}")

    return "\n\n".join(bullets)