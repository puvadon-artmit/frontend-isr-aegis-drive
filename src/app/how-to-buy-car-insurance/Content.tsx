import React from "react";
import Image from "next/image";
import Insurance from "../image/how-to-buy/insurance.png"; // ไอคอนประกัน
import Payment from "../image/how-to-buy/cashless-payment.png"; // ไอคอนการชำระเงิน
import CPT from "../image/doc/พรบ.png"; // ไอคอนเอกสาร
import Check from "../image/how-to-buy/check.png"; // ไอคอนตรวจสอบ

export default function Content() {
  const cardData = [
    {
      title: "เลือกประกันกับบริษัทที่ชอบ",
      description: "(ที่อื่นให้เลือกเจ้าเดียวเรามีให้เลือก 15 เจ้า)",
      icon: Insurance,
    },
    {
      title: "กรอกข้อมูลรถที่ต้องการทำประกัน",
      description: "(อย่าลืมเตรียมเลขตัวถัง สำหรับกรอกข้อมูลประกันน้า)",
      icon: CPT,
    },
    {
      title: "พอใจเบี้ยแล้วจ่ายได้เลย",
      description:
        "ผ่อนบัตรเครดิตได้ทุกธนาคารหรือ จะผ่อนสดกับเงินติดล้อ ด้วย QR Payment",
      icon: Payment,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h2 className="text-xl md:text-2xl font-bold text-center text-white mb-8">
        วิธีซื้อประกันรถยนต์ด้วยตนเอง โดยไม่ต้องโทรคุยให้ยุ่งยาก ที่ ISR BY Aegis Drive
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="relative bg-white shadow-md rounded-lg p-6 flex flex-col items-center hover:bg-gray-100 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            <div className="absolute top-[-10px] right-[-10px] bg-blue-500 text-white font-bold w-8 h-8 flex items-center justify-center rounded-full">
              {index + 1}
            </div>

            {/* <div className="absolute top-[-10px] right-[-10px]">
              <Image 
                src={Check} 
                alt="Check" 
                width={30} 
                height={30} 
                className="rounded-md" 
              />
            </div> */}

            <div className="mb-4">
              <Image
                src={card.icon}
                alt={card.title}
                width={100}
                height={80}
                className="rounded-md h-16 w-[63px]"
                priority
              />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2 text-black">
                {card.title}
              </h3>
              <p className="text-gray-700">{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
