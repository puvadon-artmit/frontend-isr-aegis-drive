import Header_Electric_Car from "./Header_Electric_Car";
import { fetchBrandEVCar } from '../server/get-brands-ev';
import { fetchInsurance } from '../server/get-insurance';
import { Container, Select } from '@mui/material';
import Select_brand from "./Select_brand";
import Header_SR from "./Header_SR";
import Footer from "../../components/Footer";
import Latest_plan from "@/app/components/Latest_plan";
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

export const revalidate = 60; 

export default async function Page() {
  try {
    const brands = await fetchBrandEVCar(); 
    const insurance = await fetchInsurance()

    return (
      <div>
        <Container maxWidth="md">
          <Header_SR />
          <Header_Electric_Car />
        </Container>
        
        <Latest_plan />

        <div className="bg-gradient-to-b from-[#00213B] to-[#21619d] h-auto mt-4">
        <Select_brand brands={brands} insurance={insurance} />
      {/* <Selete_Dateinsurance /> */}
          {/* <SelectInsurance insurance={insurance}/>  */}
      
        <div className="mt-16 sm:mt-24 md:mt-32 lg:mt-48">
          <Footer />
        </div>
        </div>
      </div>
    );
  } catch (err) {
    const error = (err as Error).message || "ไม่สามารถดึงข้อมูลแบรนด์ได้";
    return <div className="text-red-500 text-center">{error}</div>; 
  }
}
