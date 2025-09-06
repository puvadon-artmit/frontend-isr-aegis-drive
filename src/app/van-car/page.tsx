"use client"
import { useState, useEffect } from "react";
import Van_brand from './Van_brand';
import Contentvan from './Contentvan';
import  store  from '../store/store';
import { Provider } from 'react-redux';
import nev_en from "../../../public/locales/en/nevbar.json";
import nev_th from "../../../public/locales/th/nevbar.json";
import messages_en from "../../../public/locales/en/common.json";
import messages_th from "../../../public/locales/th/common.json"
import Navbar from "../components/Nevbar";
import { IntlProvider } from 'react-intl';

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
        <Provider store={store}>
          <div>
            <Navbar />
            <Contentvan />
            <Van_brand />
          </div>
        </Provider>
      </IntlProvider>
    )
  );
}
