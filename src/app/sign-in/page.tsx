import type { Metadata } from "next";
import { useState, useEffect } from "react";
import { IntlProvider } from "react-intl";
import Navbar from "../components/Nevbar";
import Footer from "../components/Footer";
import Content from "./Content";
import { cookies } from "next/headers";
import Header_NV from "./Header_NV";
import { getMetadata } from "./GenerateMetadata";
import Image from "next/image";
import Background from "../image/background/26.png"
import '../css/background.css'

// export async function generateMetadata(): Promise<Metadata> {
//   const locale = cookies().get("locale")?.value || "th";
//   const metadata = getMetadata(locale as "en" | "th");

//   return {
//     title: metadata.title,
//     description: metadata.description,
//   };
// }

export default function Page() {
  return (
    <div>
      <div className="relative min-h-screen bg-gradient-to-br from-indigo-800 to-blue-500">
   
      <Image 
        src={Background} 
        alt="Background" 
        layout="fill"
        className="absolute inset-0 object-cover opacity-30 no-drag" 
      />
        <Content />
      </div>
    </div>
  );
}
