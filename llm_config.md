# OpenAI API Setup in n8n

This guide walks you through connecting your workflow to **OpenAI** to perform text cleaning and document classification on the raw OCR data output.

## Prerequisites
- An OpenAI account.
- An **API Key** generated from the OpenAI dashboard.
- Credits/Billing configured on the OpenAI account.

## Step-by-Step Configuration

1. **HTTP Request Node**:
   - **Method**: POST
   - **URL**: `https://api.openai.com/v1/chat/completions`

2. **Authentication**:
   - Under Headers, add a parameter:
   - **Name**: `Authorization`
   - **Value**: `Bearer YOUR_OPENAI_API_KEY` (Replace with your actual key, preserve the word "Bearer ").

3. **Body Setup (JSON Mode)**:
   - Make sure the body sends raw JSON containing the message structure and the prompt passed from the previous Code node.
   - We utilize OpenAI's `response_format: {"type": "json_object"}` which guarantees standard JSON is returned allowing our final parser to easily map the clean text and document classification fields.

## Modifying the Prompt
If you need different fields (like specifically extracting invoice amounts or names), you can edit the prompt inside the preceding Code Node `Extract Text & Prepare LLM Prompt`. Instruct the LLM to output those specific keys in the JSON, and update the final JSON parsing node to map them to your Google Sheets output!
