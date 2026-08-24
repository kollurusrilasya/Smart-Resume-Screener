import re

import fitz  # PyMuPDF

EMAIL_RE = re.compile(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}")
# Matches phone numbers with optional country code, spaces, dashes, or dots.
PHONE_RE = re.compile(r"(?:\+?\d{1,3}[-.\s]?)?(?:\(?\d{2,4}\)?[-.\s]?){2,4}\d{3,4}")


class UnsupportedFileError(ValueError):
    """Raised when a file isn't a resume format we support (PDF/TXT)."""


def extract_text(file_bytes: bytes, filename: str) -> str:
    """Return raw text from a PDF or TXT resume file."""
    lower = filename.lower()

    if lower.endswith(".pdf"):
        return _extract_pdf_text(file_bytes)
    if lower.endswith(".txt"):
        return file_bytes.decode("utf-8", errors="ignore")

    raise UnsupportedFileError(f"Unsupported file type: {filename}")


def _extract_pdf_text(file_bytes: bytes) -> str:
    text_parts = []
    with fitz.open(stream=file_bytes, filetype="pdf") as doc:
        for page in doc:
            text_parts.append(page.get_text())
    return "\n".join(text_parts)


def extract_contact_details(raw_text: str) -> dict:
    """Regex-based extraction for the two fields worth double-checking
    independently of the LLM: email and phone are unambiguous patterns,
    so there's no reason to trust a model's judgement over a regex."""
    email_match = EMAIL_RE.search(raw_text)
    phone_match = PHONE_RE.search(raw_text)

    phone = ""
    if phone_match:
        candidate = phone_match.group().strip()
        # Guard against false positives (e.g. a lone 3-digit number)
        digits = re.sub(r"\D", "", candidate)
        if len(digits) >= 7:
            phone = candidate

    return {
        "email": email_match.group() if email_match else "",
        "phone": phone,
    }
