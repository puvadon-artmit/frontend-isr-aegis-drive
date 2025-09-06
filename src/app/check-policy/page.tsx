import React from 'react'
import type { Metadata } from "next";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import Content from './Content';
import Header_NV from './Header_NV';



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
     <Header_NV />

     <div className='mt-[55px] sm:mt-[100px] md:mt-[80px] xl:mt-[60px]'>
     <Content />
     </div>
    </div>
  )
}

