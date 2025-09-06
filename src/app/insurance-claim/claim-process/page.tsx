import type { Metadata } from "next";
import Footer from "../../components/Footer";
import Header_NV from "./Header_NV";
import { cookies } from "next/headers";
import { getMetadata } from "./GenerateMetadata";
import Topic1 from "./Topic1";
import Topic2 from "./Topic2";
import Topic3 from "./Topic3";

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
    <div className="bg-gradient-to-r from-[#1a1a2e] via-[#16213e] to-[#0f3460]">
      <Header_NV />


      <Topic1 />
      <Topic2 />
      <Topic3 />



      <div className="mt-16 sm:mt-24 md:mt-20 lg:mt-20">
        <Footer />
      </div>
    </div>
  );
}
