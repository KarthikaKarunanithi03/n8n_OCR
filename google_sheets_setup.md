# Google Sheets Setup in n8n

This guide walks you through connecting your n8n workflow to Google Sheets to store the extracted OCR text and metadata.

## Prerequisites
1. A **Google Account**.
2. A new **Google Sheet** created with the following headers in the first row:
   - File Name
   - Extracted Text
   - Processed Date
   - Document Type
   - Status

## Step-by-Step Configuration

1. **Add a Google Sheets Node**: Connect it after the "Parse & Clean Text" Code node.
2. **Credentials**:
   - Create a new credential for "**Google Sheets API**".
   - Depending on your n8n setup, you can use **OAuth2** (easier for users) or a **Service Account**.
   - Follow the in-app n8n instructions to authenticate with Google.
3. **Action Settings**:
   - **Operation**: `Append Row`
4. **Spreadsheet Selection**:
   - **Spreadsheet ID**: Paste the ID from your Google Sheet URL (the long string between `/d/` and `/edit`).
   - **Sheet Name**: Select your active sheet (usually `Sheet1`).
5. **Column Mapping**:
   - Instead of Auto-map, set **Mapping Mode** to `Define Below`.
   - Add the specific columns mapping to the JSON output from the previous script:
     - `File Name` -> `={{ $json.FileName }}`
     - `Extracted Text` -> `={{ $json.ExtractedText }}`
     - `Processed Date` -> `={{ $json.ProcessedDate }}`
     - `Document Type` -> `={{ $json.DocumentType }}`
     - `Status` -> `={{ $json.Status }}`

## Testing the Connection
Click "Execute Node" on the Google Sheets node to test appending a row manually. Ensure that your script node successfully outputs the aforementioned variables.
