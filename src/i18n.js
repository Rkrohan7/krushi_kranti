import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import { resources } from "./locales.js";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: resources.en },
      mr: { translation: resources.mr },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "mr"],
    load: "languageOnly",
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "krushi-kranti-language",
      caches: ["localStorage"],
    },
    interpolation: {
      escapeValue: false,
    },
    initImmediate: false,
  });

i18n.on("languageChanged", (language) => {
  document.documentElement.lang = language === "mr" ? "mr" : "en";
});

export default i18n;
