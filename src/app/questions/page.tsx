import React from 'react';
import Image from 'next/image';
import Content from './Content';
import Header from './Header';
import Header_NV from './Header_NV';
import Team from '../image/background/blue.png';
import Footer from '../components/Footer';
import Footer_FT from './Footer_FT';
import type { Metadata } from "next";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import '../css/background.css'
import { GetQuestionBYType } from './server/get-question-by-type';


export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th"; 
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

export default async function Page() {
  let question: TypeQuestion[] = [];
  let error: string | null = null;

  try {
    question = await GetQuestionBYType();
  } catch (err) {
    error = (err as Error).message || "ไม่สามารถดึงข้อมูลบทความได้";
    console.log(err);
  }

  return (
    <div className="h-screen relative">
      <div className="relative h-2/3 bg-gradient-to-r from-[#022f8f] to-[#00213B]">
        <Image 
          src={Team} 
          alt="Team Background" 
          layout="fill"
          className="absolute object-cover opacity-5 no-drag" 
        />
        <Header />
        <Header_NV />
        <div className="flex-grow">
          <Content question={question}/>
        </div>
      </div>

      <Footer_FT />
      <Footer />
    </div>
  );
}
