"use client";
import { useState, useEffect } from "react";
import Nevbar from "../../components/Nevbar";
import Image from "next/image";
import { IntlProvider } from "react-intl";
import messages_en from "../../../../public/locales/en/common.json";
import messages_th from "../../../../public/locales/th/common.json";
import nev_en from "../../../../public/locales/en/nevbar.json";
import nev_th from "../../../../public/locales/th/nevbar.json";

const messages = {
  en: { ...messages_en, ...nev_en },
  th: { ...messages_th, ...nev_th },
};

export default function Header_SR() {

  const [locale, setLocale] = useState<"en" | "th">("th");

  useEffect(() => {
    const getCookieValue = (name: string): string | null => {
      const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
      return match ? decodeURIComponent(match[2]) : null;
    };

    const savedLocale = getCookieValue("locale") as "en" | "th" | null;
    if (savedLocale) {
      setLocale(savedLocale); 
    }
  }, []);
  
  // const [locale, setLocale] = useState<"en" | "th" | null>(null); 

  // useEffect(() => {
  //   const savedLocale = localStorage.getItem("locale") as "en" | "th";
  //   if (savedLocale) {
  //     setLocale(savedLocale);
  //   } else {
  //     setLocale("th");
  //   }
  // }, []);

  return (
    <div>
      {locale && (
        <IntlProvider locale={locale} messages={messages[locale]}>
         
            <Nevbar />
            
        </IntlProvider>
      )}
    </div>
  );
}
