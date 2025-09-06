"use client";
import { useState } from "react";
import Image from "next/image";
import World from "../image/promotion/world.png";
import Link from "next/link";
import "../css/button-promotion.css";
import "../css/button-promotion-chek.css";

export default function InsurancePromotion() {
  const [showAlert, setShowAlert] = useState(false);
  const [discountCode, setDiscountCode] = useState("");

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    setDiscountCode(code);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };
  return (
    <div className="text-white py-16 mt-14">
     {showAlert && (
  <div className="fixed inset-0 z-50 flex items-center justify-center mt-0 sm:mt-96">
    <div className="relative flex w-3/4 max-w-96 h-24 bg-white rounded-xl overflow-hidden shadow-lg">
      <svg width="16" height="96" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M 8 0 
           Q 4 4.8, 8 9.6 
           T 8 19.2 
           Q 4 24, 8 28.8 
           T 8 38.4 
           Q 4 43.2, 8 48 
           T 8 57.6 
           Q 4 62.4, 8 67.2 
           T 8 76.8 
           Q 4 81.6, 8 86.4 
           T 8 96 
           L 0 96 
           L 0 0 
           Z"
          fill="#66cdaa"
          stroke="#66cdaa"
          stroke-width="2"
          stroke-linecap="round"
        ></path>
      </svg>
      <div className="mx-2.5 overflow-hidden w-full">
        <p className="mt-1.5 text-xl font-bold text-[#66cdaa] leading-8 mr-3 overflow-hidden text-ellipsis whitespace-nowrap">
          สำเร็จ !
        </p>
        <p className="overflow-hidden leading-5 break-all text-zinc-400 max-h-10 text-sm">
          คัดลอกส่วนลด :{" "}
          <strong className="text-green-600 text-lg">{discountCode}</strong>{" "}
          เรียบร้อยแล้ว!
        </p>
      </div>
   
    </div>
  </div>
)}

      <div className="container mx-auto text-center px-4">
        <h1 className="text-5xl font-extrabold mb-4">
          โปรโมชั่นพิเศษประกันภัย
        </h1>
        <p className="text-lg mb-12">
          ใช้รหัส &quot;no-paper&quot; ก่อนชำระเงิน รับส่วนลดทันที 5%
          สำหรับการซื้อประกันรถยนต์ภาคสมัครใจชั้น 1
        </p>

        <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8 mb-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-4 flex-wrap mb-2">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4 text-green-600 text-center sm:text-left">
              ลดกระดาษ ลดการใช้ทรัพยากร พร้อมรับส่วนลด
            </h2>
            <Image
              src={World}
              width={100}
              height={100}
              alt="World icon"
              className="h-8 w-8 sm:h-10 sm:w-10 mt-[-6px] sm:mt-[-12px]"
            />
          </div>

          <p className="text-gray-600 mb-2 sm:pl-24 sm:pr-24">
            ลดการพิมพ์เอกสาร
            และเป็นการประหยัดกระดาษที่สามารถนำไปใช้ในกิจกรรมอื่นๆ ที่มีประโยชน์
            ในการพัฒนาโลกของเราไปพร้อมกับการได้รับส่วนลดสุดคุ้ม 5%
          </p>
          <p className="text-gray-600 mb-6 text-center">
            สำหรับการซื้อประกันรถยนต์ภาคสมัครใจชั้น 1
          </p>

          <div className="flex items-center justify-center mb-8">
            <span className="bg-[#f7f7f7] text-black px-8 py-2 rounded-lg text-2xl shadow-md">
              no-paper
            </span>

            <button
              className="button-promotion ml-4 bg-green-500"
              onClick={() => copyToClipboard("no-paper")}
            >
              คัดลอก
            </button>
          </div>
        </div>

        <div className="bg-white text-blue-500 rounded-lg shadow-xl p-6 sm:p-8 mb-8 max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-semibold mb-6 text-green-600 text-center">
            วิธีการใช้โปรโมชั่น &quot;no-paper&quot;
          </h3>

          <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6"></hr>

          <div className="space-y-6 sm:space-y-4 sm:pl-20">
            {/* Step 1 */}
            <div className="flex items-start space-x-4 sm:space-x-6">
              <div className="flex-shrink-0">
                <span className="text-3xl text-blue-500">1.</span>
              </div>
              <div className="text-base sm:text-lg text-gray-700">
                กรอกรหัส &quot;no-paper&quot; ในช่องรหัสส่วนลดก่อนทำการชำระเงิน
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex items-start space-x-4 sm:space-x-6">
              <div className="flex-shrink-0">
                <span className="text-3xl text-blue-500">2.</span>
              </div>
              <div className="text-base sm:text-lg text-gray-700">
                ตรวจสอบส่วนลด 5% ที่จะถูกหักจากยอดรวมก่อนการชำระเงิน
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex items-start space-x-4 sm:space-x-6">
              <div className="flex-shrink-0">
                <span className="text-3xl text-blue-500">3.</span>
              </div>
              <div className="text-base sm:text-lg text-gray-700">
                ชำระเงินตามขั้นตอนที่เว็บไซต์กำหนด
              </div>
            </div>

            {/* Step 4 */}
            <div className="flex items-start space-x-4 sm:space-x-6">
              <div className="flex-shrink-0">
                <span className="text-3xl text-blue-500">4.</span>
              </div>
              <div className="text-base sm:text-lg text-gray-700">
                รับประกันรถยนต์ภาคสมัครใจชั้น 1 พร้อมส่วนลดทันที 5%
              </div>
            </div>
          </div>

          <p className="text-gray-600 mt-6 mb-8 text-center text-sm sm:text-base sm:pl-24 sm:pr-24">
            เมื่อคุณใช้โปรโมชั่นนี้ ไม่เพียงแต่จะได้รับส่วนลดทันที 5% เท่านั้น
            แต่ยังเป็นการร่วมมือกับเราในการรักษาสิ่งแวดล้อมโดยการลดการใช้กระดาษในทุกขั้นตอนของการทำธุรกรรม
          </p>

          <div className="flex justify-center">
            <Link href="/check-insurance">
              <button className="reward-btn transition ease-in-out transform hover:scale-105 bg-green-500">
                <span className="IconContainer">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 60 20"
                    className="box-top box"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-width="4"
                      stroke="#6A8EF6"
                      d="M2 18L58 18"
                    ></path>
                    <circle
                      stroke-width="5"
                      stroke="#6A8EF6"
                      fill="#101218"
                      r="7"
                      cy="9.5"
                      cx="20.5"
                    ></circle>
                    <circle
                      stroke-width="5"
                      stroke="#6A8EF6"
                      fill="#101218"
                      r="7"
                      cy="9.5"
                      cx="38.5"
                    ></circle>
                  </svg>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 58 44"
                    className="box-body box"
                  >
                    <mask fill="white" id="path-1-inside-1_81_19">
                      <rect rx="3" height="44" width="58"></rect>
                    </mask>
                    <rect
                      mask="url(#path-1-inside-1_81_19)"
                      stroke-width="8"
                      stroke="#6A8EF6"
                      fill="#101218"
                      rx="3"
                      height="44"
                      width="58"
                    ></rect>
                    <line
                      stroke-width="6"
                      stroke="#6A8EF6"
                      y2="29"
                      x2="58"
                      y1="29"
                      x1="-3.61529e-09"
                    ></line>
                    <path
                      stroke-linecap="round"
                      stroke-width="5"
                      stroke="#6A8EF6"
                      d="M45.0005 20L36 3"
                    ></path>
                    <path
                      stroke-linecap="round"
                      stroke-width="5"
                      stroke="#6A8EF6"
                      d="M21 3L13.0002 19.9992"
                    ></path>
                  </svg>

                  <span className="coin"></span>
                </span>
                <span className="text">ใช้โปรโมชั่นตอนนี้</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
