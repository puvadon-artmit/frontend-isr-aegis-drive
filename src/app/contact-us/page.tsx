import type { Metadata } from "next";
import Header_contact from "./Header_contact";
import Footer from "../components/Footer";
import BoxContact from "./Box_contact";
import Header_NV from "./Header_NV";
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
    <div className="bg-gradient-to-b from-slate-400 to-slate-200 h-auto">
      <div className="relative sm:top-8">
        <Header_NV />
        <Header_contact />
      
        
      </div>
      <div className="sm:top-16 mt-4 sm:mt-16 p-10 md:p-0 sm:p-0">
        <BoxContact />
      </div>
      <div className="mt-16 sm:mt-24 md:mt-32 lg:mt-48">
        <Footer />
      </div>
    </div>
  );
}
