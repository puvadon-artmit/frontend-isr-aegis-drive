"use client"
import React from "react";
import Aegis_DriveLOGO from "../image/logo_company/Aegis_Drive.png";
import ATCLOGO from "../image/Aegis-Drive-White.png";
import MLWLOGO from "../image/logo_company/Aegis.png";
import Image from "next/image";
import Container from "@mui/material/Container";
import Zero_Percent from "../image/ouradvantages/zero_percent.png"
import Credit_Card from "../image/ouradvantages/Credit_card.png"
import Care from "../image/ouradvantages/care.png"
import Time from "../image/ouradvantages/time.png"
import Gift from "../image/ouradvantages/gift.png"

export default function OurAdvantages() {
  return (
    <div className="flex justify-center">
      <div className="bg-white p-4 rounded-lg shadow-lg mt-16 max-w-6xl">
        <h2 className="text-2xl font-semibold text-gray-700 mb-3 text-center">
          ทำไมต้องซื้อประกันออนไลน์ กับ ISR BY Aegis Drive
        </h2>
        <Container maxWidth="md">
          <p className="text-gray-700">
            การทำประกันออนไลน์กับเราเป็นทางเลือกที่สะดวกและรวดเร็ว!
            ด้วยบริการจากโบรกเกอร์ประกันภัยออนไลน์ที่เชื่อถือได้
            คุณไม่ต้องเสียเวลาเข้าไปค้นหาข้อมูลจากเว็บไซต์ของบริษัทประกันหลายแห่งอีกต่อไป
            <strong className="text-blue-900"> ISR BY Aegis Drive</strong>{" "}
            มุ่งมั่นที่จะทำให้ประสบการณ์ของคุณเป็นเรื่องง่ายและปลอดภัย
            เราคัดสรรแผนประกันที่มีคุณภาพและเหมาะสมกับความต้องการของคุณ
            เพื่อให้คุณเลือกแผนที่ดีที่สุดได้อย่างสะดวกสบาย
          </p>
        </Container>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 list-none justify-items-center mt-16">
          <li className="flex flex-col items-center">
            <Image
              src={Zero_Percent}
              alt="AegisDrive"
              width={80}
              height={80}
              className="mb-1 object-contain rounded-sm"
            />
            <span className="text-sm sm:text-lg text-black md:text-base text-center mt-4">
              ผ่อน 0%
            </span>
            <p className="text-center text-black">
              โปรโมชันบัตรเครดิต ผ่อน สบาย ๆ 0% เมื่อซื้อประกัน
            </p>
          </li>
          <li className="flex flex-col items-center">
            <Image
              src={Credit_Card}
              alt="Aegis Auto by Aegis_Drive"
              width={80}
              height={80}
              className="mb-1 object-contain rounded-2xl" 
            />
            <span className="text-sm sm:text-lg md:text-base text-black text-center mt-4">
              เลือกช่องทางการจ่ายเงิน
            </span>
            <p className="text-center text-black">
              มีทั้งจ่ายผ่าน บัตรเครดิต บัตรเดบิต หรือ ผ่อนกับเงินติดล้อ
            </p>
          </li>
          <li className="flex flex-col items-center">
            <Image
              src={Care}
              alt="Honda Aegis"
              width={80}
              height={80}
              className="mb-1 object-contain rounded-2xl"
            />
            <span className="text-sm sm:text-lg text-black md:text-base text-center mt-4">
              เลือกประกันที่เหมาะกับคุณ
            </span>
            <p className="text-center text-black">
              มีแผนประกันให้เลือกกว่า 15 บริษัทประกันชั้นนำ
            </p>
          </li>
          {/* เพิ่มรายการเพิ่มเติมตามต้องการ */}
          <li className="flex flex-col items-center">
            <Image
              src={Time}
              alt="New Company"
              width={80}
              height={80}
              className="mb-1 object-contain rounded-2xl"
            />
            <span className="text-sm sm:text-lg text-black md:text-base text-center mt-4">
              บริการ 24 ชั่วโมง
            </span>
            <p className="text-center text-black">
              รับเรื่อง ร้องเรียนให้คำปรึกษา 24 ชั่วโมง
            </p>
          </li>
          <li className="flex flex-col items-center">
            <Image
              src={Gift}
              alt="Another Company"
              width={80}
              height={80}
              className="mb-1 object-contain rounded-2xl"
            />
            <span className="text-sm sm:text-lg text-black md:text-base text-center mt-4">
              กิจกรรมและส่วนลด ตลอดปี
            </span>
            <p className="text-center text-black">
              แค่เปรียบเทียบประกันออนไลน์
            </p>
          </li>
        </ul>


      </div>
    </div>
  );
}
