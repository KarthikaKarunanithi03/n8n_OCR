# Google Gemini API Setup in n8n

This guide explains how to get a **free** Google Gemini API key and configure the **"Extract Medications (Gemini)"** HTTP node in your workflow.

## Free Tier Limits
- **15 requests per minute** / **1,500 requests per day** — completely free
- No credit card required
- Model used: **gemini-2.0-flash** (fast, accurate, free)

---

## Step 1 — Get Your Free API Key

1. Go to **[https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)**.
2. Sign in with your **Google account**.
3. Click **"Create API Key"**.
4. Select any existing Google Cloud project (or let it create one for you).
5. **Copy** the API key shown. Keep it safe.

---

## Step 2 — Configure the Gemini Node in n8n

Open the **"Extract Medications (Gemini)"** HTTP Request node in your workflow and confirm:

| Setting | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=YOUR_GEMINI_API_KEY` |
| **Body Type** | `Raw (JSON)` |
| **Content-Type** | `application/json` |
| **Body** | *(Pre-filled — the prompt is built by the previous node)* |

Simply **replace `YOUR_GEMINI_API_KEY`** in the URL field with the API key you copied in Step 1.

---

## How the Gemini Node Works

The node receives the raw OCR text from the previous node and sends a structured prompt to Gemini asking it to extract the medication table. Gemini always responds with a strict JSON object like this:

```json
{
  "medications": [
    {
      "type": "TAB.",
      "genericName": "PAN 40 MG",
      "dose": "40 MG",
      "frequency": "1-0-0",
      "route": "P/O",
      "days": "3 Days"
    }
  ]
}
```

The next code node then maps each item in the array to a row in Google Sheets.
