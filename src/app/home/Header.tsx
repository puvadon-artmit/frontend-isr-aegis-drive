"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import { FormattedMessage, IntlProvider } from "react-intl";
import messages_en from "../../../public/locales/en/common.json";
import messages_th from "../../../public/locales/th/common.json";
import nev_en from "../../../public/locales/en/nevbar.json";
import nev_th from "../../../public/locales/th/nevbar.json";

const messages = {
  en: { ...messages_en, ...nev_en },
  th: { ...messages_th, ...nev_th },
};

export default function Header() {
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

  // if (!locale) return null;

  return (
    <IntlProvider locale={locale} messages={messages[locale]}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          height: "100%",
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
          style={{ marginBottom: "20px" }}
        >
          <h1 className="flex items-center  font-bold text-[#00345c] m-0 text-[36px] lg:text-[68px] relative"
            style={{
              WebkitTextStroke: "2px #d0d0d0", 
            
            }}
          >
            Aegis<span className="text-[#888888] ml-2">Drive</span>
            <motion.span
              className="absolute left-0 bottom-[-10px] h-1"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              style={{
                width: "100%",
                height: "4px",
                // background:
                //   "linear-gradient(90deg, rgba(0, 51, 102, 0) 0%, rgba(0, 51, 102, 1) 100%)",
                background: "linear-gradient(90deg, rgba(128, 128, 128, 0) 0%, rgba(128, 128, 128, 1) 100%)",
                borderRadius: "2px",
                transformOrigin: "left",
              }}
            ></motion.span>
          </h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ marginTop: "20px" }}
        >
          <p className="text-center text-lg sm:text-xl md:text-2xl text-white">
            <FormattedMessage id="welcome" />
            <br />
            <FormattedMessage id="welcome2" />
          </p>
        </motion.div>
        
      </Box>
    </IntlProvider>
  );
}
