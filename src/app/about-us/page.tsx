import type { Metadata } from "next";
import Content_about from './Content_about';
import Section_detail from './Section_detail';
import Team_isr from './Team_isr';
import What_about from './What_about';
import Footer from '../components/Footer';
import Header_about from "./Header_about";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import Header_NV from "./Header_NV";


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
   
        <div>
          <Header_NV />
          <Content_about />
          <Header_about />
        
          {/* <Isr_story /> */}
         
          <Team_isr />
          {/* <Card_about /> */}
          <Section_detail />
          <What_about />
          <Footer />
        </div>
   
  );
}
