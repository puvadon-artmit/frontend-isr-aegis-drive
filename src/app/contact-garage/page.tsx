import React from 'react';
import Image from 'next/image';
import Content from './Content';
import Header from './Header';
import Team from '../image/background/blue.png';
import Footer from '../components/Footer';
import type { Metadata } from "next";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import '../css/background.css'
import { GetServiceCenter } from './server/get-all-service-center';


export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th"; 
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function Page() {
  let servicecenter: TypeServiceCenter[] = [];
  let error: string | null = null;

  try {
    servicecenter = await GetServiceCenter();
  } catch (err) {
    error = (err as Error).message || "ไม่สามารถดึงข้อมูลบทความได้";
    console.log(err);
  }

  return (
    <div className="bg-gradient-to-b from-[#00213B] to-[#022f8f]">
        <Header />
       
        <div className="pt-16 sm:pt-28">
       <Content servicecenter={servicecenter}/>
       </div>
    
      <Footer />
    </div>
  );
}
