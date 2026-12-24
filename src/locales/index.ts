import { createI18n } from "vue-i18n";
import enUS from "./en-US.json";
import itIT from "./it-IT.json";

// The review emails say which language they are written in: the page opens in the same one.
const asked = new URLSearchParams(window.location.search).get("lang") || navigator.language;
const lang = asked.toLowerCase().startsWith("it") ? "it-IT" : "en-US";

const i18n = createI18n<false>({
  legacy: false,
  locale: lang,
  fallbackLocale: "en-US",
  messages: {
    "en-US": enUS,
    "it-IT": itIT,
  },
});

export default i18n;
