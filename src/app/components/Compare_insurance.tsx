"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import { motion } from "framer-motion";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";
import Link from "next/link";
import Analysing from "../image/compare/ab-testing.png";
import "../css/cta-button.css"

export default function CompareInsurance({
  selectedPlans,
}: CompareInsuranceProps) {
  const [insurancePlans, setInsurancePlans] = useState<InsurancePlan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  useEffect(() => {
    if (selectedPlans.length > 0) {
      const fetchInsurancePlans = async () => {
        try {
          const response = await axios.get<InsurancePlan[]>(
            `/api/fetchCompare?ids=${selectedPlans.join(",")}`
          );
          setInsurancePlans(response.data);
        } catch (err) {
          setError("ไม่สามารถดึงข้อมูลแผนประกันภัยได้");
        } finally {
          setLoading(false);
        }
      };

      fetchInsurancePlans();
    } else {
      setLoading(false);
    }
  }, [selectedPlans]); // เพิ่ม selectedPlans เป็น dependency

  const removePlan = (plan_id: string) => {
    setInsurancePlans((prevPlans) =>
      prevPlans.filter((plan) => plan.plan_id !== plan_id)
    );
    const updatedPlans = insurancePlans.filter(
      (plan) => plan.plan_id !== plan_id
    );
    localStorage.setItem(
      "selectedPlans",
      JSON.stringify(updatedPlans.map((plan) => plan.plan_id))
    );
  };

  if (loading) return <div className="text-center text-sm">Loading...</div>;

  if (error)
    return <div className="text-red-600 text-center text-sm">{error}</div>;

  if (insurancePlans.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-50 shadow-lg z-50">
      {/* ปุ่มพับเก็บ/แสดง */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full bg-gray-100 py-2 text-center text-sm flex items-center justify-center"
      >
        {isCollapsed ? (
          <ExpandMoreIcon className="text-black" />
        ) : (
          <ExpandLessIcon className="text-black" />
        )}
        <span className="ml-2 text-black">
          {isCollapsed
            ? "แสดงเปรียบเทียบแผนประกันภัย"
            : "ซ่อนเปรียบเทียบแผนประกันภัย"}
        </span>
      </button>

      {/* เนื้อหาที่มีแอนิเมชันพับเก็บ */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: isCollapsed ? 0 : "auto" }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden"
      >
        <div className="p-3 max-h-80 overflow-x-auto">
          <div className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0">
            {insurancePlans.map((plan) => (
              <div
                key={plan.plan_id}
                className="flex items-center w-full max-w-xs p-4 text-gray-500 bg-white rounded-lg shadow relative"
              >
                <div className="inline-flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-lg overflow-hidden">
                  <Image
                    src={plan.insurance_company_image}
                    alt={plan.company}
                    width={40}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                </div>

                <div className="ms-4 text-sm">
                  <h2 className="font-semibold">{plan.company}</h2>
                  <p>ราคา : {plan.price.toLocaleString()} บาท / ปี</p>
                  <p>ระดับ : {plan.level}</p>
                </div>
                <button
                  onClick={() => removePlan(plan.plan_id)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-600 transition"
                  aria-label="ลบ"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
            <Link href="/compare-insurance">
              <div className="pt-5 flex justify-center">
                

                <button type="button" className="cta-button flex items-center gap-2 h-14 font-semibold rounded-lg text-sm px-6 py-2.5 shadow-lg transform transition-transform hover:scale-105 active:scale-95">
                <Image
                    src={Analysing}
                    alt="เปรียบเทียบ"
                    width={40}
                    height={40}
                    className="w-6 h-6 mr-2 animate-pulse"
                  />
     เปรียบเทียบแผนประกัน
</button>
              </div>
            </Link>
          </div>

          {insurancePlans.length === 0 && (
            <p className="text-center text-xs">ไม่มีแผนประกันภัยที่เลือก</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
