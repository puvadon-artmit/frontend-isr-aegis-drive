"use client"
import { useEffect, useState } from "react";
import Image from "next/image";
import Car from "../image/icon_home/car-insurance.png";
import Electric_Cars from "../image/icon_home/fast-charge.png";
import Van from "../image/icon_home/image.png";
import Pa from "../image/icon_home/pa_insurance_icon.svg";
import Home from "../image/icon_home/home_insurance_icon.svg";
import Life from "../image/icon_home/life_insurance_icon.svg";
import Claim from "../image/claim/clipboard (1).png"
import Workshop from "../image/claim/location.png"
import Promotion from "../image/icon_home/sales.png"
import { motion } from "framer-motion";
import { FormattedMessage, IntlProvider } from "react-intl";
import Link from 'next/link';
import messages_en from "../../../public/locales/en/common.json";
import messages_th from "../../../public/locales/th/common.json";

const messages = {
  en: messages_en,
  th: messages_th,
};

export default function ChoiceInsurance() {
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
    <IntlProvider locale={locale} messages={messages[locale]}>
      <div className="flex justify-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ marginTop: "10px" }}
        >
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-6 gap-6">
            <Link href="/check-insurance/car">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
                <Image
                  src={Car}
                  width={60}
                  height={60}
                  className="w-10 h-10 sm:w-16 sm:h-16 md:w-12 md:h-12"
                  alt="Car icon"
                />
                <h1 className="text-xs sm:text-base mt-2 text-center">
                  <FormattedMessage id="car_insurance" values={{ br: <br /> }} />
                </h1>
              </div>
            </Link>

            <Link href="/check-insurance/electric-car">
              <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
                <Image
                  src={Electric_Cars}
                  width={60}
                  height={60}
                  className="w-10 h-10 sm:w-16 sm:h-16 md:w-12 md:h-12"
                  alt="Electric Cars icon"
                />
                <h1 className="text-xs sm:text-base mt-2 text-center">
                  <FormattedMessage id="electriccar_insurance" values={{ br: <br /> }} />
                </h1>
              </div>
            </Link>

            <Link href="/check-insurance/van">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
              <Image
                src={Van}
                width={60}
                height={60}
                className="w-10 h-10 sm:w-16 sm:h-16 md:w-12 md:h-12"
                alt="Van icon"
              />
              <h1 className="text-xs sm:text-base mt-2 text-center">
                <FormattedMessage id="van_insurance" values={{ br: <br /> }} />
              </h1>
            </div>
            </Link>

            {/* <Link href="https://www.Aegis Autofastfit.com/th/find-location" target="_blank" rel="noopener noreferrer"> */}
            <Link href="/contact-garage">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
              <Image
                src={Workshop}
                width={60}
                height={60}
                alt="Search Repair Centers icon"
                className="w-10 h-10 sm:w-16 sm:h-16 md:w-12 md:h-12"
              />
              <h1 className="text-xs sm:text-base mt-2 text-center">
                <FormattedMessage id="search_repair_centers" values={{ br: <br /> }} />
              </h1>
            </div>
            </Link>

            <Link href="/insurance-claim">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
              <Image
                src={Claim}
                width={60}
                height={60}
               className="w-8 h-8 sm:w-14 sm:h-14 md:w-10 md:h-10 mt-2"
                alt="Claim Insurance icon"
              />
              <h1 className="text-xs sm:text-base text-center mt-2">
                <FormattedMessage id="claim_insurance" values={{ br: <br /> }} />
              </h1>
            </div>
            </Link>


            <Link href="/promotion">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-28 md:h-28 border-2 border-blue-500 rounded-3xl flex flex-col items-center justify-center transition-transform duration-300 hover:scale-110 hover:bg-[#02345d] hover:border-gray-400 hover:text-white bg-white text-black">
              <Image
                src={Promotion}
                width={60}
                height={60}
                alt="promotion Insurance icon"
                className="w-10 h-10 sm:w-16 sm:h-16 md:w-12 md:h-12"
              />
              <h1 className="text-xs sm:text-base mt-2 text-center">
                <FormattedMessage id="promotion" values={{ br: <br /> }} />
              </h1>
            </div>
            </Link>
          </div>
        </motion.div>
      </div>
    </IntlProvider>
  );
}
