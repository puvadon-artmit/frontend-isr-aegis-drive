import type { Metadata } from "next";
import Footer from "../components/Footer";
import Header_NV from "./Header_NV";
import { cookies } from "next/headers";
import { getMetadata } from "./GenerateMetadata";
import Heading from "./Heading";
import Topic from "./Topic";
import CardClaim from "./CardClaim";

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
    <div className="bg-white">
      <Header_NV />
      <div className="pt-14">
        <Heading />
      </div>
      <Topic />

      <div className="mt-[-34px]">
        <Footer />
      </div>
    </div>
  );
}
