"use client";
import React, { useState, useEffect } from "react";
import Container from "@mui/material/Container";
import Navbar from "../../components/Nevbar";
import { IntlProvider } from "react-intl";
import nev_en from "../../../../public/locales/en/nevbar.json";
import nev_th from "../../../../public/locales/th/nevbar.json";
import messages_en from "../../../../public/locales/en/common.json";
import messages_th from "../../../../public/locales/th/common.json";

const messages = {
  en: { ...messages_en, ...nev_en },
  th: { ...messages_th, ...nev_th },
};

export default function Header_NV() {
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

  return (
    <Container
      maxWidth="sm"
      sx={{ padding: { xs: "26px", sm: "26px", md: "36px" } }}
    >
      <IntlProvider locale={locale} messages={messages[locale]}>
        <div>
          <Navbar />
        </div>
      </IntlProvider>
    </Container>
  );
}
