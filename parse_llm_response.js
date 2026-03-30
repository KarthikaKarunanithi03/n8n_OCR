const results = [];

for (let i = 0; i < $input.all().length; i++) {
    const item = $input.all()[i];

    // Maintain the file name reference across the workflow nodes
    const prevNodeData = $("Extract Text & Prepare LLM Prompt").first();
    const fileName = prevNodeData.json.fileName || "Unknown_Document";

    // Create the final structured object designed to map to Google Sheets columns
    let finalOutput = {
        FileName: fileName,
        ExtractedText: "",
        ProcessedDate: new Date().toISOString(),
        DocumentType: "Unknown",
        Status: "Success"
    };

    try {
        // Validate the LLM response object
        if (item.json && item.json.choices && item.json.choices.length > 0) {

            // Extract the raw string from the LLM content
            const llmMessage = item.json.choices[0].message.content;

            // Parse the JSON object guaranteed by response_format = json_object
            const structuredData = JSON.parse(llmMessage);

            // Assign the structured outputs to the final array
            finalOutput.ExtractedText = structuredData.cleanText || "No text explicitly returned by LLM";
            finalOutput.DocumentType = structuredData.documentType || "Unknown Type";

        } else {
            throw new Error("Invalid or empty response from OpenAI/LLM");
        }
    } catch (error) {
        // Catch JSON parsing errors or logical failures
        finalOutput.Status = "Failed - LLM Output Processing";
        finalOutput.ExtractedText = "Error parsing LLM response: " + error.message;
    }

    // Supply the formatted final outcome directly to the Google Sheets integration node
    results.push({ json: finalOutput });
}

return results;
