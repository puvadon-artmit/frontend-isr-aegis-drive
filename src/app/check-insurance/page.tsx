import React from "react";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getMetadata } from "./GenerateMetadata";
import Content from "./Content";
import Header_NV from "./Header_NV";

export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th";
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default function page() {
  return (
    <div className="">
      <Header_NV />
      <div className="flex flex-col justify-center items-center min-h-screen">
        <div className="text-center my-8 mt-24 sm:mt-4">
          <p className="text-3xl font-bold bg-gradient-to-r from-blue-800 to-[#00213B] bg-clip-text text-transparent">
            เลือกประกันที่เหมาะกับรถของคุณ
          </p>

          <p className="text-lg text-gray-700 mt-2">
            สำหรับรถยนต์ส่วนบุคคลทุกประเภท
          </p>
        </div>

        <div className="mt-4 sm:mt-14">
          <Content />
        </div>
      </div>
    </div>
  );
}
