import React from 'react'
import Header_SR from './Header_SR'
import Content_Compare from './Content_Compare'
import type { Metadata } from "next";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import Footer from '../components/Footer';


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
    <div className="bg-gradient-to-b from-[#00213B] to-[#022f8f]">
      <Header_SR />
      <div className='mt-14'>
      <Content_Compare />
      </div>
      <Footer />
    </div>
  )
}

