import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getTranslationKeys, resources } from "../src/locales.js";

function getValue(source, path) {
  return path.split(".").reduce((value, key) => value?.[key], source);
}

test("English and Marathi resources contain the same translation keys", () => {
  assert.deepEqual(
    getTranslationKeys(resources.en).sort(),
    getTranslationKeys(resources.mr).sort(),
  );
});

test("literal translation keys used by the app exist in both languages", async () => {
  const appSource = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  const keys = [...appSource.matchAll(/\bt\("([^"]+)"/g)].map((match) => match[1]);

  for (const language of ["en", "mr"]) {
    for (const key of keys) {
      assert.notEqual(getValue(resources[language], key), undefined, `${language}.${key}`);
    }

    for (const product of Object.keys(resources[language].products.items)) {
      assert.notEqual(resources[language].products.items[product].description, undefined);
    }

    for (const article of Object.keys(resources[language].journal.articles)) {
      assert.equal(resources[language].journal.articles[article].body.length, 3);
    }
  }
});
