const SHEET_NAME = "Distributor Applications";
const HEADERS = [
  "Submitted at",
  "Full name",
  "Mobile number",
  "WhatsApp number",
  "Email",
  "Business / firm name",
  "Business type",
  "Years in business",
  "Other brands distributed",
  "City / Taluka",
  "District",
  "State",
  "PIN code",
  "Business address",
  "Service area",
  "Godown / storage availability",
  "Storage capacity",
  "Transport arrangement",
  "GST status",
  "GSTIN",
  "Expected monthly feed sales",
  "Products of interest",
  "Additional notes",
  "Consent",
];

function doPost(event) {
  const input = event && event.parameter ? event.parameter : {};
  const parameters = event && event.parameters ? event.parameters : {};
  const requestId = /^[a-f0-9-]{36}$/i.test(input.requestId || "")
    ? input.requestId
    : "";

  try {
    if (input.website) {
      throw validationError("bot_verification");
    }

    const products = parameters.productInterests || [];
    const required = [
      "fullName",
      "mobile",
      "businessName",
      "businessType",
      "yearsInBusiness",
      "cityTaluka",
      "district",
      "state",
      "pinCode",
      "businessAddress",
      "serviceArea",
      "godownAvailability",
      "transportAvailability",
      "gstStatus",
      "consent",
    ];

    for (let index = 0; index < required.length; index += 1) {
      if (!String(input[required[index]] || "").trim()) {
        throw validationError("required_fields");
      }
    }

    const mobileDigits = String(input.mobile).replace(/\D/g, "");
    if (mobileDigits.length < 10 || mobileDigits.length > 13) {
      throw validationError("invalid_mobile");
    }

    if (!/^\d{6}$/.test(String(input.pinCode))) {
      throw validationError("invalid_pin");
    }

    if (products.length === 0) {
      throw validationError("products_required");
    }

    if (input.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) {
      throw validationError("invalid_email");
    }

    if (input.gstin && !/^[0-9A-Za-z]{15}$/.test(input.gstin)) {
      throw validationError("invalid_gstin");
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
      if (!spreadsheet) {
        throw validationError("sheet_unavailable");
      }

      let sheet = spreadsheet.getSheetByName(SHEET_NAME);
      if (!sheet) {
        sheet = spreadsheet.insertSheet(SHEET_NAME);
      }

      if (sheet.getLastRow() === 0) {
        sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      }

      sheet.appendRow([
        new Date(),
        safeCell(input.fullName),
        safeCell(input.mobile),
        safeCell(input.whatsapp),
        safeCell(input.email),
        safeCell(input.businessName),
        safeCell(input.businessType),
        safeCell(input.yearsInBusiness),
        safeCell(input.existingBrands),
        safeCell(input.cityTaluka),
        safeCell(input.district),
        safeCell(input.state),
        safeCell(input.pinCode),
        safeCell(input.businessAddress),
        safeCell(input.serviceArea),
        safeCell(input.godownAvailability),
        safeCell(input.godownCapacity),
        safeCell(input.transportAvailability),
        safeCell(input.gstStatus),
        safeCell(input.gstin),
        safeCell(input.expectedMonthlySales),
        safeCell(products.join(", ")),
        safeCell(input.additionalNotes),
        "Yes",
      ]);
    } finally {
      lock.releaseLock();
    }

    return createResponse(requestId, true, "");
  } catch (error) {
    console.error("Distributor application could not be saved:", error);
    return createResponse(requestId, false, error.code || "submission_failed");
  }
}

function validationError(code) {
  const error = new Error(code);
  error.code = code;
  return error;
}

function safeCell(value) {
  const text = String(value || "").trim().slice(0, 2000);
  return /^[\s]*[=+\-@]/.test(text) ? "'" + text : text;
}

function createResponse(requestId, ok, errorCode) {
  const payload = JSON.stringify({
    type: "distributor-application-result",
    requestId: requestId,
    ok: ok,
    errorCode: errorCode,
  }).replace(/</g, "\\u003c");

  const html =
    "<!doctype html><html><head><meta charset=\"utf-8\"></head><body>" +
    "<script>window.parent.postMessage(" +
    payload +
    ", '*');</script></body></html>";

  return HtmlService.createHtmlOutput(html).setXFrameOptionsMode(
    HtmlService.XFrameOptionsMode.ALLOWALL,
  );
}
