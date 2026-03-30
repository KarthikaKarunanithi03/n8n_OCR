// ============================================================
// Parse OCR Text Node (Step 4)
// ============================================================
// Simplified: just extracts and cleans the raw text from
// OCR.Space and passes the filename + raw text forward.
// The actual structured extraction is done by Gemini in step 5.
// ============================================================

const results = [];

for (let i = 0; i < $input.all().length; i++) {
  const item = $input.all()[i];

  let fileName = "Uploaded_Document";
  try {
    fileName = $("Prepare OCR Payload").first().json.fileName || "Uploaded_Document";
  } catch (e) { }

  let rawText = "";
  let status = "Success";

  try {
    const ocrResponse = item.json;

    if (ocrResponse.IsErroredOnProcessing || !ocrResponse.ParsedResults || ocrResponse.ParsedResults.length === 0) {
      status = "Failed - OCR Error";
      const errMsg = ocrResponse.ErrorMessage;
      rawText = Array.isArray(errMsg)
        ? errMsg.join(", ")
        : (errMsg || "Unknown OCR.Space error");
    } else {
      // Combine all parsed pages into one string
      const pageTexts = ocrResponse.ParsedResults.map(pr => (pr.ParsedText || "").trim());
      rawText = pageTexts.join("\n\n");

      // Normalize line endings and excessive whitespace
      rawText = rawText.replace(/\r\n/g, "\n");
      rawText = rawText.replace(/\n{3,}/g, "\n\n");
      rawText = rawText.trim();

      if (rawText.length === 0) {
        status = "Warning - No Text Found";
        rawText = "OCR completed but no text was detected in the image.";
      }
    }
  } catch (error) {
    status = "Failed - OCR Parse Exception";
    rawText = "Error: " + error.message;
  }

  results.push({
    json: {
      fileName: fileName,
      rawText: rawText,
      ocrStatus: status,
      processedDate: new Date().toISOString()
    }
  });
}

return results;
