import React from 'react'
import Header from './Header'
import Content from './Content'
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

export default function page() {
  return (
    <div className='flex flex-col items-center justify-start h-[60vh] bg-gradient-to-r from-[#00213B] to-[#022f8f] p-4'>
        <Header />
        <Content />
    </div>
  )
}
