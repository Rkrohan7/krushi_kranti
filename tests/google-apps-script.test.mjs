import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
import test from "node:test";

const source = await readFile(
  new URL("../google-apps-script/Code.gs", import.meta.url),
  "utf8",
);

function createHarness() {
  const rows = [];
  let headers = [];
  const sheet = {
    getLastRow: () => (headers.length ? rows.length + 1 : 0),
    getRange: (_row, _column, _rowCount, _columnCount) => ({
      setValues: (values) => { headers = values[0]; },
      setFontWeight: () => {},
    }),
    setFrozenRows: () => {},
    appendRow: (values) => { rows.push(values); },
  };
  const spreadsheet = {
    getSheetByName: () => (headers.length || rows.length ? sheet : null),
    insertSheet: () => sheet,
  };
  const context = {
    console: { error: () => {} },
    LockService: {
      getScriptLock: () => ({ waitLock: () => {}, releaseLock: () => {} }),
    },
    SpreadsheetApp: { getActiveSpreadsheet: () => spreadsheet },
    HtmlService: {
      XFrameOptionsMode: { ALLOWALL: "ALLOWALL" },
      createHtmlOutput: (content) => ({
        content,
        setXFrameOptionsMode: () => ({ content }),
      }),
    },
  };
  vm.runInNewContext(source, context);
  return { context, getHeaders: () => headers, rows };
}

function validPost(overrides = {}) {
  const parameter = {
    requestId: "123e4567-e89b-12d3-a456-426614174000",
    fullName: "Asha Patil",
    mobile: "+91 98765 43210",
    whatsapp: "",
    email: "asha@example.com",
    businessName: "Asha Dairy Supplies",
    businessType: "Proprietorship",
    yearsInBusiness: "1–3 years",
    existingBrands: "",
    cityTaluka: "Pune",
    district: "Pune",
    state: "Maharashtra",
    pinCode: "411001",
    businessAddress: "1 Farm Road",
    serviceArea: "Pune and nearby villages",
    godownAvailability: "Yes, I have my own facility",
    godownCapacity: "",
    transportAvailability: "Own delivery vehicle",
    gstStatus: "Registered",
    gstin: "",
    expectedMonthlySales: "",
    additionalNotes: "",
    consent: "Yes",
    ...overrides,
  };
  return {
    parameter,
    parameters: { productInterests: ["Milking-cow feed"] },
  };
}

function responseData(output) {
  const match = output.content.match(/postMessage\((.+), '\*'\)/);
  assert.ok(match, "the response should notify the submitting page");
  return JSON.parse(match[1]);
}

test("valid distributor applications create a sheet row and confirm receipt", () => {
  const { context, getHeaders, rows } = createHarness();

  const response = context.doPost(validPost());
  const result = responseData(response);

  assert.equal(result.ok, true);
  assert.equal(result.type, "distributor-application-result");
  assert.equal(getHeaders()[0], "Submitted at");
  assert.equal(rows.length, 1);
  assert.equal(rows[0][1], "Asha Patil");
  assert.equal(rows[0][21], "Milking-cow feed");
  assert.equal(rows[0][23], "Yes");
});

test("required fields and product selection are validated before saving", () => {
  const { context, rows } = createHarness();

  const missingDistrict = context.doPost(validPost({ district: "" }));
  const noProduct = context.doPost({
    ...validPost(),
    parameters: { productInterests: [] },
  });

  assert.equal(responseData(missingDistrict).ok, false);
  assert.equal(responseData(missingDistrict).errorCode, "required_fields");
  assert.equal(responseData(noProduct).ok, false);
  assert.equal(responseData(noProduct).errorCode, "products_required");
  assert.equal(rows.length, 0);
});

test("spreadsheet formula-like text is stored as plain text", () => {
  const { context, rows } = createHarness();

  context.doPost(validPost({ businessName: "=IMPORTXML(\"example\", \"//data\")" }));

  assert.equal(rows[0][5], "'=IMPORTXML(\"example\", \"//data\")");
});
