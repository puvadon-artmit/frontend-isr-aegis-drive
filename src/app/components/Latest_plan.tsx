"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Caricon from "../image/plan/sedan.png";
import Link from "next/link";
import Close from "../image/plan/close.png";

export default function Latest_plan() {
  const [carDetails, setCarDetails] = useState<{
    brand: string;
    model: string;
    year: string;
  } | null>(null);

  useEffect(() => {
    const carInfoString = localStorage.getItem("carData");
    const carInfo = carInfoString ? JSON.parse(carInfoString) : null;

    if (carInfo && carInfo.carInfo.length > 0) {
      const brand = carInfo.carInfo[0];
      const model = carInfo.carInfo[1];
      const year = String(carInfo.carInfo[2]);
      setCarDetails({ brand, model, year });
    }
  }, []);

  const handleClose = () => {
    localStorage.removeItem("carData");
    setCarDetails(null);
  };

  return (
    <div className="flex justify-center items-center p-4">
      {carDetails ? (
        <div className="w-full relative max-w-xs bg-gradient-to-br from-blue-100 to-white rounded-lg shadow-md p-4 transition-transform transform hover:scale-105">
          <Image
            src={Close}
            alt="Close"
            width={60}
            height={60}
            className="object-contain absolute bottom-[126px] right-[-8px] rounded-full h-6 w-6"
            onClick={handleClose}
          />

          <div className="flex space-x-4 items-center">
            {/* ส่วนที่ 1: รูปภาพ */}
            <div className="flex justify-center w-1/3">
              <Image
                src={Caricon}
                alt={`${carDetails.brand} ${carDetails.model}`}
                width={60}
                height={60}
                className="object-contain"
              />
            </div>

            {/* ส่วนที่ 2: ข้อมูลรถ */}
            <div className="flex flex-col w-2/3">
              <h1 className="font-semibold text-gray-800">ข้อมูลรถล่าสุด</h1>
              <p className="text-gray-600 text-sm">
                {carDetails.brand} {carDetails.model} ( {carDetails.year} )
              </p>
            </div>
          </div>

          {/* ส่วนที่ 3: ปุ่ม */}
          <div className="flex justify-center mt-2">
            <Link href={"/plan_insurance"}>
              <button
                onClick={() => {
                  localStorage.removeItem("selectedPlans");
                }}
                className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-600/50 font-medium rounded-full text-sm px-3 py-2 text-center mb-2 transition-all duration-300"
              >
                ดูแผนประกัน
              </button>
            </Link>
          </div>
        </div>
      ) : (
        <p className="text-sm text-gray-500"></p>
      )}
    </div>
  );
}
