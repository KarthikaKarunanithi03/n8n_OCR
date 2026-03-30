// ============================================================
// Parse Gemini Medication + Patient Response Node (Step 6)
// ============================================================
// Runs after the Gemini HTTP Request node.
// Parses Gemini's response and maps each medication row into
// a flat object ready for Google Sheets, including patient details.
//
// Expected Gemini JSON output:
// {
//   "patientInfo": {
//     "name": "MRS SELVI PALANI",
//     "mrn": "0003006654",
//     "age": "54 YRS",
//     "gender": "FEMALE",
//     "date": "21/01/2025",
//     "drRegNo": "142192"
//   },
//   "medications": [
//     {
//       "type": "TAB.",
//       "genericName": "PAN 40 MG",
//       "dose": "40 MG",
//       "frequency": "1-0-0",
//       "route": "P/O",
//       "afbf": "AF",
//       "days": "3 Days"
//     }, ...
//   ]
// }
// ============================================================

const results = [];

// Retrieve metadata from upstream nodes
let fileName = "Uploaded_Document";
let processedDate = new Date().toISOString();

try {
    const ocrNode = $("Parse OCR Text").first().json;
    fileName = ocrNode.fileName || fileName;
    processedDate = ocrNode.processedDate || processedDate;
} catch (e) { }

const item = $input.first();

try {
    // Extract text from Gemini response (candidates[0].content.parts[0].text)
    const candidates = item.json.candidates;
    if (!candidates || candidates.length === 0) {
        throw new Error("No candidates in Gemini response — check your API key and model name.");
    }

    const rawContent = candidates[0].content.parts[0].text;

    // Strip markdown code fences if Gemini wraps output in ```json ... ```
    const cleaned = rawContent.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();

    const parsed = JSON.parse(cleaned);

    const patientInfo = parsed.patientInfo || {};
    const medications = parsed.medications;

    if (!Array.isArray(medications) || medications.length === 0) {
        throw new Error("No medications array found in Gemini response.");
    }

    // One output row per medication, attaching patient info to each
    for (const med of medications) {
        results.push({
            json: {
                FileName: fileName,
                ProcessedDate: processedDate,
                PatientName: patientInfo.name || "N/A",
                MRN: patientInfo.mrn || "N/A",
                Age: patientInfo.age || "N/A",
                Gender: patientInfo.gender || "N/A",
                Date: patientInfo.date || "N/A",
                DrRegNo: patientInfo.drRegNo || "N/A",
                Type: med.type || "",
                GenericName: med.genericName || "",
                Dose: med.dose || "",
                Frequency: med.frequency || "",
                Route: med.route || "",
                AFBF: med.afbf || "",
                Days: med.days || "",
                Status: "Success"
            }
        });
    }

} catch (error) {
    // Fallback single error row
    results.push({
        json: {
            FileName: fileName,
            ProcessedDate: processedDate,
            PatientName: "Error",
            Status: "Failed - " + error.message
        }
    });
}

return results;
