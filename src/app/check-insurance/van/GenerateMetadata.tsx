// ./src/app/article/GenerateMetadata.ts
import messages_en from "../../../../public/locales/en/titel.json";
import messages_th from "../../../../public/locales/th/titel.json";

// รวม messages ภาษา
const messages = {
  en: { ...messages_en },
  th: { ...messages_th },
};

// ฟังก์ชันดึง metadata ตาม locale ที่ระบุ
export function getMetadata(locale: "en" | "th") {
  return {
    title: messages[locale]["Checkevcarinsurance"],
    description: messages[locale]["Description"],
  };
}
