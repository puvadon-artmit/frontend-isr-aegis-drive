"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import compare from "../image/compare/compare.png"


export default function FullCompareInsurance() {
  const [insurancePlans, setInsurancePlans] = useState<InsurancePlan[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const storedPlans = localStorage.getItem("selectedPlans");
    const selectedPlans: string[] = storedPlans ? JSON.parse(storedPlans) : [];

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
  }, []);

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

  const extrasList = ["ช่วยเหลือฉุกเฉิน", "ภัยธรรมชาติ", "ภัยน้ำท่วม"];

  return (
    <div className="flex justify-center items-center min-h-screen p-3">
      <div className="bg-white shadow-lg p-4 rounded-lg w-full max-w-7xl overflow-x-auto mt-16">
    
        <h1 className="text-black text-center mt-8 mb-10 text-2xl">
          เปรียบเทียบแผนประกัน
        </h1>
        

        {insurancePlans.length > 0 ? (
          <table className="min-w-full divide-y divide-gray-200 text-center">
            <thead className="bg-gray-100">
              
              <tr>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                </th>
                {insurancePlans.map((plan) => (
                  <th
                    key={plan.plan_id}
                    className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {plan.company}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <tr>
              <td className="text-[#2931a5] px-6 py-4 whitespace-nowrap text-lg">รายละเอียดแผนประกัน</td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    <div className="flex justify-center items-center">
                      <Image
                        src={plan.insurance_company_image}
                        alt={plan.company}
                        width={32}
                        height={32}
                        className="rounded-lg"
                      />
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ราคา (บาท / ปี)
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.price.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ระดับประกันภัย
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.level}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ซ่อม
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.repair === "garage_repair"
                      ? "ซ่อมอู่"
                      : plan.repair === "repair_center"
                      ? "ซ่อมศูนย์บริการ"
                      : plan.repair}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  เงินกองทุน
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.fund.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ความเสียหายแรก
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.first_damages.toLocaleString()}
                  </td>
                ))}
              </tr>



              <tr>
              <td className="text-[#2931a5] px-6 py-4 whitespace-nowrap text-lg">คุ้มครองรถยนต์ที่เอาประกัน</td>
            </tr>

            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                รถเสียหาย
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.damaged_car.toLocaleString()}
                  </td>
                ))}
              </tr>
            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                รถสูญหาย/ไฟไหม้
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.lost_vehicle.toLocaleString()}
                  </td>
                ))}
              </tr>



              <tr>
              <td className="text-[#2931a5] px-6 py-4 whitespace-nowrap text-lg">คุ้มครองบุคคลภายนอก</td>
            </tr>

            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ชีวิตบุคคลภายนอกต่อคน
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.ext_life_per_person.toLocaleString()}
                  </td>
                ))}
              </tr>

            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ชีวิตบุคคลภายนอกต่อครั้ง
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.outsider_life_per_time.toLocaleString()}
                  </td>
                ))}
              </tr>

            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ทรัพย์สินบุคคลภายนอก
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.third_party_property.toLocaleString()}
                  </td>
                ))}
              </tr>
            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ค่าเสียหายส่วนแรก กรณีทรัพย์สิน
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.deductible_property_damage}
                  </td>
                ))}
              </tr>

              <tr>
              <td className="text-[#2931a5] px-6 py-4 whitespace-nowrap text-lg">คุ้มครองเพิ่มเติม</td>
            </tr>

            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                อุบัติเหตุส่วนบุคคล
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.personal_accident}
                  </td>
                ))}
              </tr>
            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ค่ารักษาพยาบาลต่อคน
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.medical_expenses_per_person}
                  </td>
                ))}
              </tr>
            <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                ประกันตัวผู้ขับขี่
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.driver_bail.toLocaleString()}
                  </td>
                ))}
              </tr>



            <tr>
              <td className="text-[#2931a5] px-6 py-4 whitespace-nowrap text-lg">บริการเสริม</td>
            </tr>
                          {extrasList.map((extra, index) => (
              <tr key={index}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {extra}
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    {plan.extras.includes(extra) ? "มี" : "ไม่มี"}
                  </td>
                ))}
              </tr>
            ))}


              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ดำเนินการ
                </td>
                {insurancePlans.map((plan) => (
                  <td
                    key={plan.plan_id}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                  >
                    <div className="flex flex-col space-y-2 items-center">
                      <button
                        onClick={() => removePlan(plan.plan_id)}
                        className="w-40 text-white bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 transition transform hover:scale-105 rounded-full py-3 shadow-lg focus:ring-4 focus:ring-red-300"
                        aria-label="ลบ"
                      >
                        ลบ
                      </button>
                      <Link href="/cpt-Insurance">
                        <button
                         className="w-40 text-white bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 transition transform hover:scale-105 rounded-full py-3 shadow-lg focus:ring-4 focus:ring-blue-300"
                          aria-label="ซื้อ"
                        >
                          ซื้อเลย
                        </button>
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        ) : (
          <p className="text-center text-xs mt-4">ไม่มีแผนประกันภัยที่เลือก</p>
        )}
      </div>
    </div>
  );
}
