"use client";
import React, { useState } from "react";
import Image from "next/image";
import CloseIcon from "@mui/icons-material/Close";
import Load from "../image/background/blue.png";
import { InsurancePlan } from "./types/type-insurance-plans"
import Link from "next/link";

interface ModalPlanProps {
  plan_id: string;
}

export default function ModalPlan({ plan_id }: ModalPlanProps) {
  const [open, setOpen] = useState(false);
  const [insurancePlan, setInsurancePlan] = useState<InsurancePlan | null>(
    null
  );
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    fetchInsurancePlan();
  };

  const handleClose = () => {
    setOpen(false);
    setInsurancePlan(null);
  };

  const fetchInsurancePlan = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/fetchPlanbyID?plan_id=${plan_id}`);
      const data: InsurancePlan = await response.json();
      setInsurancePlan(data);
    } catch (error) {
      console.error("Failed to fetch insurance plan:", error);
    } finally {
      setLoading(false);
    }
  };

  const extrasList = ["ช่วยเหลือฉุกเฉิน", "ภัยธรรมชาติ", "ภัยน้ำท่วม"];

  return (
    <div>
      <p
        className="text-center mt-4 text-blue-500 hover:text-blue-700 hover:underline cursor-pointer"
        onClick={handleOpen}
      >
        รายละเอียดเพิ่มเติม
      </p>

      {open && (
        <div
          className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center p-2 mt-40 md:mt-0"
          onClick={handleClose}
        >
          <div
            className="bg-white rounded-lg shadow-lg w-full max-w-3xl mx-auto p-4 max-h-screen overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start mt-2">
              <h1 className="text-black text-lg font-bold mb-2">
                แผนประกันเพิ่มเติม
              </h1>
              <button
                onClick={handleClose}
                className="text-gray-800 hover:text-gray-900 mt-1"
              >
                <CloseIcon className="transform -translate-y-4" />
              </button>
            </div>

            <hr />

            {/* เนื้อหา */}
            <div className="w-full flex flex-col md:flex-row mt-4">
              {/* ส่วนซ้าย (หรือด้านบนในโหมดมือถือ) */}

              <div className="w-full md:w-1/2 pr-0 md:pr-4 mb-4 md:mb-0">
                <div className="bg-white rounded-lg shadow-md flex items-center p-4 border border-gray-200">
                  {insurancePlan?.insurance_company_image ? (
                    <Image
                      src={insurancePlan.insurance_company_image}
                      alt="Insurance Company"
                      width={80}
                      height={100}
                      className="rounded-md w-20 h-20 object-cover"
                    />
                  ) : (
                    <div className="bg-gray-100 w-20 h-20 rounded-md flex items-center justify-center border border-gray-300">
                     
                    </div>
                  )}

                  <div className="ml-4">
                    <p className="text-gray-700">
                      ระดับ: {insurancePlan?.level} /{" "}
                      {insurancePlan?.repair === "garage_repair"
                        ? "ซ่อมอู่"
                        : insurancePlan?.repair === "repair_center"
                        ? "ซ่อมศูนย์บริการ"
                        : insurancePlan?.repair}
                    </p>

                    <p className="text-gray-700">
                      กองทุน: {insurancePlan?.fund.toLocaleString()} บาท
                    </p>

                    <p className="text-gray-700">
                      ค่าเสียหายส่วนแรก : {insurancePlan?.first_damages.toLocaleString()} บาท
                    </p>
                  </div>
                </div>

                {/* เนื้อหาปุ่มซื้อ */}
                <div className="w-full justify-between items-center bg-white p-4 rounded-lg hidden md:flex">
                  {/* ฝั่งซ้าย: ข้อมูลราคา */}
                  <div className="text-left">
                    <p className="text-gray-700">
                      <span className="text-2xl">
                      {insurancePlan?.price ? insurancePlan.price.toLocaleString() : 0}
                      </span>{" "}
                      บาท / ปี
                    </p>
                    <p className="text-sm mt-2 mb-2 text-gray-500">
                      ผ่อนเริ่มต้น:{" "}
                      {insurancePlan?.price
                        ? (insurancePlan.price / 12).toFixed(2)
                        : "0.00"}{" "}
                      บาท / เดือน
                    </p>
                  </div>

                  {/* ซ่อนปุ่มซื้อในหน้าจอมือถือ */}
                  <Link href="/cpt-Insurance">
                  <button
                    type="button"
                    className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
                  >
                    ซื้อเลย
                  </button>
                  </Link>
                </div>
              </div>

              {/* ส่วนขวา (หรือด้านล่างในโหมดมือถือ) */}
              <div className="w-full md:w-1/2">
                {loading ? (
                  <p className="text-gray-700">กำลังโหลดข้อมูล...</p>
                ) : insurancePlan ? (
                  <div className="flex flex-col">
                    <h3 className="text-[#2931a5] text-lg mt-2">
                      คุ้มครองรถยนต์ที่เอาประกัน
                    </h3>
                    <div className="flex justify-between">
                      <p className="text-gray-700">รถเสียหาย </p>
                      <p className="text-gray-700">
                        {insurancePlan.damaged_car.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700">รถสูญหาย/ไฟไหม้ </p>
                      <p className="text-gray-700">
                        {insurancePlan.lost_vehicle.toLocaleString()}
                      </p>
                    </div>

                    <h3 className="text-[#2931a5] text-lg mt-4">
                      คุ้มครองบุคคลภายนอก
                    </h3>

                    <div className="flex justify-between">
                      <p className="text-gray-700">ชีวิตบุคคลภายนอกต่อคน </p>
                      <p className="text-gray-700">
                        {insurancePlan.ext_life_per_person.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700">ชีวิตบุคคลภายนอกต่อครั้ง </p>
                      <p className="text-gray-700">
                        {insurancePlan.outsider_life_per_time.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700">ทรัพย์สินบุคคลภายนอก </p>
                      <p className="text-gray-700">
                        {insurancePlan.third_party_property.toLocaleString()}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700">
                        {" "}
                        ค่าเสียหายส่วนแรก กรณีทรัพย์สิน{" "}
                      </p>
                      <p className="text-gray-700">
                        {insurancePlan.deductible_property_damage}
                      </p>
                    </div>

                    <h3 className="text-[#2931a5] text-lg mt-4">
                      คุ้มครองเพิ่มเติม
                    </h3>

                    <div className="flex justify-between">
                      <p className="text-gray-700"> อุบัติเหตุส่วนบุคคล </p>
                      <p className="text-gray-700">
                        {insurancePlan.personal_accident}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700"> ค่ารักษาพยาบาลต่อคน </p>
                      <p className="text-gray-700">
                        {insurancePlan.medical_expenses_per_person}
                      </p>
                    </div>
                    <div className="flex justify-between">
                      <p className="text-gray-700"> ประกันตัวผู้ขับขี่ </p>
                      <p className="text-gray-700">
                        {insurancePlan.driver_bail.toLocaleString()}
                      </p>
                    </div>

                    <h3 className="text-[#2931a5] text-lg mt-4">บริการเสริม</h3>
                    <ul className="list-disc">
                      {extrasList.map((extra, index) => (
                        <li
                          key={index}
                          className="flex justify-between text-gray-700"
                        >
                          <span>{extra}</span>
                          <span>
                            {insurancePlan.extras.includes(extra)
                              ? "มี"
                              : "ไม่มี"}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="text-gray-700">ไม่พบข้อมูลแผนประกัน</p>
                )}
              </div>

              <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded md:my-10 mt-4 md:hidden" /> 

              <div className="w-full flex justify-between items-center bg-white p-4 rounded-lg md:hidden">
                {/* ฝั่งซ้าย: ข้อมูลราคา */}
                <div className="text-left">
                  <p className="text-gray-700">
                    <span className="text-2xl">
                      {insurancePlan?.price ?? 0}
                    </span>{" "}
                    บาท / ปี
                  </p>
                  <p className="text-sm mt-2 mb-2 text-gray-500">
                    ผ่อนเริ่มต้น:{" "}
                    {insurancePlan?.price
                      ? (insurancePlan.price / 12).toFixed(2)
                      : "0.00"}{" "}
                    บาท / เดือน
                  </p>
                </div>

                {/* ซ่อนปุ่มซื้อในหน้าจอมือถือ */}
                <Link href="/cpt-Insurance">
                <button
                  type="button"
                  className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5"
                >
                  ซื้อเลย
                </button>
                </Link>
              </div>


             <div className="mt-40"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
