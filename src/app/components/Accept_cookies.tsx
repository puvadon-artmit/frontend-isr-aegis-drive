"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import cookie from "../image/manage/cookie.png";
import { parseCookies, setCookie } from "nookies"; 
import Setting_cookies from "./Setting_cookies";

interface AcceptCookiesProps {
  onAccept: () => void; 
}


export default function AcceptCookies({ onAccept }: AcceptCookiesProps) {
  const [show, setShow] = useState(false); 

  useEffect(() => {
    const cookies = parseCookies();
    if (!cookies["cookies-accepted-isr-by-aegis-drive"]) {
      setShow(true); 
    }
  }, []);

  const handleAcceptAll = () => {
    setCookie(null, "cookies-accepted-isr-by-aegis-drive", "true", {
      maxAge: 30 * 24 * 60 * 60, 
      path: "/",
    });
    setShow(false);
    if (onAccept) {
      onAccept(); 
    }
  };


  if (!show) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 bg-black bg-opacity-20 z-50 p-4">
      <div
        className="relative flex flex-col md:flex-row items-center justify-between 
                      bg-white bg-opacity-90 backdrop-blur-md p-6 rounded-lg shadow-lg max-w-7xl mx-auto 
                      md:space-x-4 md:space-y-0 space-y-4"
      >
        {/* รูปคุกกี้ */}
        <Image
          src={cookie}
          alt="Cookie"
          className="absolute top-[-10px] left-[-20px] w-14 h-14 md:w-10 md:h-10"
        />

        {/* ข้อความ */}
        <p className="text-gray-700 md:flex-1">
        เว็บไซต์นี้ใช้คุกกี้เพื่อยกระดับประสบการณ์การใช้งานของคุณ และเพื่อให้บริการที่ดีที่สุด กรุณายอมรับการใช้คุกกี้เพื่อให้เราสามารถให้บริการคุณได้อย่างเต็มที่ คุณสามารถศึกษาข้อมูลเพิ่มเติมเกี่ยวกับการใช้คุกกี้ของเราได้ที่
          <a
            href="https://www.autocorpgroup.com/th/sustainability/personal-data-protection-act/cookie-policy"
            className="text-blue-600 hover:underline ml-1"
          >
            นโยบายการใช้คุกกี้
          </a>{" "}
          และ
          <a
            href="https://www.autocorpgroup.com/th/sustainability/personal-data-protection-act/privacy-policy"
            className="text-blue-600 hover:underline ml-1"
          >
            นโยบายการคุ้มครองข้อมูลส่วนบุคคล
          </a>
          .
        </p>
        {/* ปุ่ม */}
        <div className="flex flex-row gap-4">
       {/* <Setting_cookies /> */}
          <button
            onClick={handleAcceptAll}
            className="flex-grow min-w-[120px]  bg-blue-600 hover:bg-blue-800 text-white py-3 rounded-full transition"
          >
            ยอมรับทั้งหมด
          </button>
        </div>
      </div>
    </div>
  );
}
