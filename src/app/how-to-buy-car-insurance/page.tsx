// Page.tsx
import { UIProvider } from './UIContext';
import Header_NV from './Header_NV';
import Content from './Content';
import CancellationPolicy from './Cancellation_Policy';
import Image from 'next/image';
import Car from '../image/background/car.png';
import '../css/background.css';
import Footer from '../components/Footer';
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

export default function Page() {
  return (
    <UIProvider>
      <div className="h-screen relative">
        <div className="relative h-2/3 bg-gradient-to-r from-[#022f8f] to-[#00213B]">
          <Image 
            src={Car} 
            alt="Car Background" 
            layout="fill"
            className="absolute object-cover opacity-10 no-drag" 
          />
          <Header_NV /> 
          <Content />
          <div className='mt-8'>
          <CancellationPolicy />
          </div>
         
        </div>
   
      </div>
    </UIProvider>
  );
}
