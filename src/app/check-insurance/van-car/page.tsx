"use client";
import { useState, useEffect } from "react";
import { IntlProvider } from "react-intl";
import Navbar from "../../components/Nevbar";
import nev_en from "../../../../public/locales/en/nevbar.json";
import nev_th from "../../../../public/locales/th/nevbar.json";
import messages_en from "../../../../public/locales/en/common.json";
import messages_th from "../../../../public/locales/th/common.json";

import Footer from "../../components/Footer";

const messages = {
  en: { ...messages_en, ...nev_en },
  th: { ...messages_th, ...nev_th },
};

export default function Page() {
  const [locale, setLocale] = useState<"en" | "th" | null>(null);

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale") as "en" | "th";
    if (savedLocale) {
      setLocale(savedLocale);
    } else {
      setLocale("th");
    }
  }, []);

  return (
    locale && (
      <IntlProvider locale={locale} messages={messages[locale]}>
        <div className="bg-gradient-to-b from-slate-400 to-slate-200 h-auto">
          <Navbar />
          <div className="relative sm:top-8">
            {/* <Header_NV />
            <Header_contact /> */}
          </div>
          <div className="relative sm:top-16 p-10 md:p-0 sm:p-0">
            {/* <BoxContact /> */}
          </div>
        </div>

        <div className="mt-16 sm:mt-24 md:mt-32 lg:mt-48">
      <Footer />
    </div>
      </IntlProvider>
    )
  );
}
