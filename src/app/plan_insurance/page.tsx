import Content_plan from './Content_plan';
import Footer from "../components/Footer";
import Header_NV from "./Header_NV";
import { cookies } from "next/headers"; 
import { getMetadata } from "./GenerateMetadata";
import type { Metadata } from "next";
import { GetInsurancePlanById } from "./server/get-insurance-plan-by-id";
import Modal_plan from './Modal_plan';

export async function generateMetadata(): Promise<Metadata> {
  const locale = cookies().get("locale")?.value || "th"; 
  const metadata = getMetadata(locale as "en" | "th");

  return {
    title: metadata.title,
    description: metadata.description,
  };
}

const Page: React.FC<{ params: { plan_id: string } }> = async ({ params }) => {
  const { plan_id } = params;

  let insuranceplan: InsurancePlan | null = null;

  if (plan_id) {
    try {
      insuranceplan = await GetInsurancePlanById(plan_id);
    } catch (error) {
      console.error('Error fetching insurance plan:', error);
    }
  }

  return (
    <div className="bg-gradient-to-b from-[#00213B] to-[#022f8f]">
      <Header_NV />
      <Content_plan/> 
      <Footer />
      {/* <Modal_plan insurancePlan={insuranceplan} /> */}
    </div>
  );
};

export default Page;
