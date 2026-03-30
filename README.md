# Prescription OCR — Full Extractor

A high-accuracy **n8n workflow** that extracts both **Patient Details** and the **Medication Table** from prescription images using **OCR.Space** and **Google Gemini AI**.

## Extracted Information

| Category | Fields |
|---|---|
| **Patient Info** | Name, MRN, Age, Gender, Date |
| **Doctor Info** | Doctor Registration Number |
| **Medication** | Type, Generic Name, Dose, Frequency, Route, AF/BF, Days |

## Architecture

```
Webhook → OCR.Space (Text) → Gemini AI (Structured JSON) 
        → Google Sheets (History) + Webhook Response (UI)
```

## Setup Instructions

1. **Import `workflow.json`** into n8n.
2. **OCR.Space Key**: Get at [ocr.space](https://ocr.space) → add to `apikey` header in OCR node.
3. **Gemini AI Key**: Get at [aistudio.google.com](https://aistudio.google.com) → add to URL in Gemini node.
4. **Google Sheets**: Replace `YOUR_GOOGLE_SHEET_ID` in the last node.
   - Your sheet columns should be: **File Name, Processed Date, Patient Name, MRN, Age, Gender, Date, Dr Reg No, Type, Generic Name, Dose, Frequency, Route, Days, Status**

## Usage

1. Open `index.html` in your browser.
2. Upload a prescription image (like the *Sri Ramachandra Medical Centre* one).
3. View the extracted Patient Details card and the Medication Table instantly.
