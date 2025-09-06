import messages_en from "../../../public/locales/en/titel.json";
import messages_th from "../../../public/locales/th/titel.json";

const messages = {
  en: { ...messages_en },
  th: { ...messages_th },
};

export function getMetadata(locale: "en" | "th") {
  return {
    title: messages[locale]["Frequentlyaskedquestions"],
    description: messages[locale]["Description"],
  };
}
