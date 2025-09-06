"use client";
import React, { useState, useEffect } from "react";
import Aegis_DriveLOGO from "../image/Aegis-Drive-White.png";
import ATCLOGO from "../image/Aegis-Drive-White.png";
import MLWLOGO from "../image/Aegis-Drive-White.png";
import Image from "next/image";
import Team from "../image/team/team_coffe.png";

export default function HeaderAbout() {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [carCount, setCarCount] = useState(0);
  const targetEmployeeCount = 420;
  const targetCarCount = 85000;

  useEffect(() => {
    const employeeInterval = setInterval(() => {
      setEmployeeCount((prevCount) => {
        if (prevCount < targetEmployeeCount) {
          return prevCount + 4;
        }
        clearInterval(employeeInterval);
        return prevCount;
      });
    }, 10);

    const carInterval = setInterval(() => {
      setCarCount((prevCount) => {
        if (prevCount < targetCarCount) {
          return prevCount + 500;
        }
        clearInterval(carInterval);
        return prevCount;
      });
    }, 10);
    return () => {
      clearInterval(employeeInterval);
      clearInterval(carInterval);
    };
  }, []);

  return (
    <div className="flex relative  flex-col justify-center items-center min-h-screen bg-gray-100 p-4 space-y-8">
      <Image
        src={Team}
        alt="Team Background"
        layout="fill"
        className="absolute inset-0 object-cover opacity-30"
      />
      <div className="relative z-10 flex flex-col justify-center items-center">
        {/* Container สำหรับ Card ทั้งหมด */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-6xl">
          {/* Card สำหรับ ISR */}
          <div className="bg-white shadow-lg rounded-lg p-6 text-stone-800">
            <h2 className="text-2xl font-bold mb-4 text-center">ISR By Aegis Drive</h2>
            <p className="mb-4">
              ทำให้ประกันภัยเป็นเรื่องง่ายและเข้าถึงได้ในราคาที่เหมาะสม
            </p>
            <p className="mb-4">
              คุณรู้สึกไหมว่าประกันภัยนั้นซับซ้อน เข้าใจยาก และน่าเบื่อหน่าย?
            </p>
            <p className="mb-4">
              ที่ ISR By AegisDrive
              เรามุ่งมั่นที่จะนำเสนอประกันภัยที่เข้าใจง่ายและไม่ซับซ้อน
              พร้อมบริการที่ยอดเยี่ยมสำหรับลูกค้า และที่สำคัญคือราคาไม่แพง
            </p>
            <p className="mb-4">
              เรามีการพัฒนาอย่างต่อเนื่อง
              เพื่อมอบประสบการณ์ที่ดีที่สุดให้กับลูกค้า
              ผ่านนวัตกรรมและเทคโนโลยีที่ตอบสนองต่อความคิดเห็นของคุณ
            </p>
            <p className="mb-4">
              ISR By AegisDrive
              ก่อตั้งขึ้นโดยกลุ่มผู้บริหารที่มีประสบการณ์ในธุรกิจประกันภัย
              ด้วยเป้าหมายในการทำให้ธุรกิจประกันภัยให้ความสำคัญกับลูกค้าเป็นหลัก
            </p>
          </div>

          {/* Container สำหรับ Card พันธมิตรและข้อมูลองค์กร */}
          <div className="flex flex-col space-y-4">
            {/* Card สำหรับข้อมูลองค์กร */}
            <div className="bg-white shadow-lg rounded-lg p-6 text-stone-800">
              <h3 className="text-xl font-semibold mb-2 text-center">
                ข้อมูลองค์กร
              </h3>
              <p className="mb-4">
                บริษัทของเราดำเนินธุรกิจเกี่ยวกับอุตสาหกรรมยานยนต์
                รวมถึงการขายและการบริการ และธุรกิจอื่นๆ ที่เกี่ยวข้อง
              </p>
              <div className="flex justify-between">
                <span className="text-xl">จำนวนพนักงาน:</span>
                <span
                  className="text-2xl text-[#08345c] font-semibold"
                  style={{
                    WebkitTextStroke: "1px gray",
                    WebkitTextFillColor: "#08345c",
                  }}
                >
                  {employeeCount}+
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-xl">จำนวนรถยนต์ที่ใช้บริการ:</span>
                <span
                  className="text-2xl text-[#08345c] font-semibold"
                  style={{
                    WebkitTextStroke: "1px gray",
                    WebkitTextFillColor: "#08345c",
                  }}
                >
                  {carCount}
                </span>
              </div>
            </div>

            {/* Card สำหรับพันธมิตร */}
            <div className="bg-white shadow-lg rounded-lg p-6 text-stone-800">
              <h3 className="text-xl font-semibold mb-2 text-center">
                พันธมิตรของเรา
              </h3>
              <ul className="flex space-x-6 list-none justify-center mt-8">
                <li className="flex flex-col items-center">
                  <Image
                    src={Aegis_DriveLOGO}
                    alt="AegisDrive"
                    width={80}
                    height={80}
                    className="mb-1 object-contain rounded-sm"
                  />
                  <span className="text-sm sm:text-lg md:text-base text-center">
                    AegisDrive
                  </span>
                </li>
                <li className="flex flex-col items-center">
                  <Image
                    src={ATCLOGO}
                    alt="Aegis Auto by Aegis Drive"
                    width={80}
                    height={80}
                    className="mb-1 object-contain rounded-2xl"
                  />
                  <span className="text-sm sm:text-lg md:text-base text-center">
                    Aegis Auto by Aegis Drive
                  </span>
                </li>
                <li className="flex flex-col items-center">
                  <Image
                    src={MLWLOGO}
                    alt="Honda Aegis"
                    width={80}
                    height={80}
                    className="mb-1 object-contain rounded-2xl"
                  />
                  <span className="text-sm sm:text-lg md:text-base text-center">
                    Honda Aegis
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
