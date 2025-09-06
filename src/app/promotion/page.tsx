import React from "react";
import Image from "next/image";
import Content from "./Content";
import Header from "./Header";
import Team from "../image/background/blue.png";
import Footer from "../components/Footer";
import Footer_FT from "./Footer_FT";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { getMetadata } from "./GenerateMetadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th";
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function Page() {
  return (
    <div className="h-full relative bg-gradient-to-b from-[#00213B] to-[#022f8f]">
      <Header />
      <Content />
      <Footer />
    </div>
  );
}
