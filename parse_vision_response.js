const results = [];

for (let i = 0; i < $input.all().length; i++) {
    const item = $input.all()[i];

    // Retrieve the original filename from the first node
    const prevNodeData = $("Prepare Vision Payload").first();
    const fileName = prevNodeData.json.fileName || "Unknown_Document";

    try {
        const visionResponse = item.json;
        let rawText = "";

        // Safely extract the OCR text structure from Google's response object
        if (visionResponse.responses && visionResponse.responses[0] && visionResponse.responses[0].fullTextAnnotation) {
            rawText = visionResponse.responses[0].fullTextAnnotation.text;
        } else {
            throw new Error("No text found in Google Vision API response. Ensure the API ran successfully.");
        }

        // Construct the structured prompt passing the OCR text to the LLM
        const llmPrompt = `
      You are an expert OCR cleanup and document structuring assistant.
      I am providing you with raw OCR text extracted by Google Vision API from a document named "${fileName}".
      
      Your task is to:
      1. Fix any clear OCR typos, artifacts, or improper line breaks.
      2. Determine the Document Type (e.g., Invoice, Receipt, Medical Report, Letter, Form, etc.).
      3. Structure the cleaned text logically.
      
      Respond ONLY with a valid JSON object matching this exact structure:
      {
        "cleanText": "The fully cleaned and formatted text string here",
        "documentType": "The classified document type"
      }
      
      RAW OCR TEXT:
      ---
      ${rawText}
      ---
    `;

        // Push the output variable targeting the LLM HTTP Node
        results.push({
            json: {
                fileName: fileName,
                llmPrompt: llmPrompt,
                status: "Prepared for LLM Processing"
            }
        });

    } catch (error) {
        // Fail gently passing a readable status for debugging
        results.push({
            json: {
                fileName: fileName,
                extractedText: error.message,
                status: "Failed - Vision Processing"
            }
        });
    }
}

return results;
