# OCR.Space API Setup in n8n

This guide explains how to configure the **OCR.Space HTTP Request node** in your n8n workflow to extract text from images for free.

## Step 1: Get Your Free OCR.Space API Key

1. Go to **[https://ocr.space/ocrapi](https://ocr.space/ocrapi)**.
2. Fill in the form at the bottom of the page with your **name** and **email address**.
3. Click **"Get API Key"** — your key will be emailed to you instantly.
4. *(No credit card required. Free plan: 500 images/day.)*

## Step 2: Configure the HTTP Request Node in n8n

Open the **"OCR.Space API"** node in your n8n workflow and set:

| Setting | Value |
|---|---|
| **Method** | `POST` |
| **URL** | `https://api.ocr.space/parse/image` |
| **Headers → apikey** | `YOUR_OCR_SPACE_API_KEY` *(replace with your actual key)* |
| **Body Type** | `Multipart Form Data` |
| **Body → file** | Binary Data (from the previous code node) |

## Step 3: Key OCR Parameters Explained

The workflow already includes optimal settings. Here's what they do:

| Parameter | Value | Why |
|---|---|---|
| `language` | `eng` | English text (change for other languages) |
| `OCREngine` | `2` | Engine 2 is more accurate for complex layouts |
| `detectOrientation` | `true` | Auto-rotates skewed/sideways images |
| `scale` | `true` | Upscales low-resolution images for better results |
| `isTable` | `false` | Set to `true` if uploading tables/receipts |

## Supported Languages
Change the `language` parameter in the body to one of:
`eng` (English), `ger` (German), `fra` (French), `spa` (Spanish), `hin` (Hindi), `ara` (Arabic), `por` (Portuguese), `jpn` (Japanese), `chi_sim` (Chinese Simplified)

## Free Tier Limits
- **500 requests per day** (per IP)
- Max **5MB** per file
- Supports: JPG, PNG, GIF, PDF, BMP, TIFF
