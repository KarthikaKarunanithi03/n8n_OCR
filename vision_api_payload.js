// ============================================================
// OCR.Space Payload Preparation Node
// ============================================================
// This node runs after the Webhook trigger. Its job is to:
// 1. Find the binary file from the webhook trigger.
// 2. Extract the filename for downstream use.
// 3. Pass the binary property name to the HTTP Request node
//    so it can attach the file correctly as multipart/form-data.
// ============================================================

const results = [];

for (const item of $input.all()) {
    try {
        // The webhook stores the uploaded file in item.binary
        // The property is typically named "data" or "file"
        const binaryKeys = item.binary ? Object.keys(item.binary) : [];

        if (binaryKeys.length === 0) {
            throw new Error(
                "No binary data found in webhook input. " +
                "Make sure the upload form sends the file correctly."
            );
        }

        // Pick the first binary attachment found
        const binaryPropertyName = binaryKeys[0];
        const binaryMeta = item.binary[binaryPropertyName];

        // Try to extract a human-readable filename from the binary metadata
        const fileName = binaryMeta.fileName || binaryMeta.name || "Uploaded_Document";

        results.push({
            json: {
                fileName: fileName,
                binaryPropertyName: binaryPropertyName
            },
            // Pass the binary data reference forward so the HTTP node can use it
            binary: item.binary
        });

    } catch (error) {
        results.push({
            json: {
                error: error.message,
                fileName: "Error_Processing_Binary",
                binaryPropertyName: null
            }
        });
    }
}

return results;
