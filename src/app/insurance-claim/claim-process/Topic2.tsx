import React from "react";
import Image from "next/image";
import Email from "../../image/claim/email.png";

export default function Topic2() {
  return (
    <div className="flex justify-center p-2">
      <div className="max-w-4xl w-full bg-white px-6 py-6 md:px-8 md:py-12 rounded-lg shadow-sm">
        <div className="flex justify-center mb-4">
          <Image
            src={Email}
            style={{ borderRadius: "6px" }}
            className="h-8 w-8"
            alt="Email"
            width={100}
            height={100}
          />
        </div>

        <h2 className="text-3xl font-bold text-[#02345d] text-center mb-2">
          ช่องทางการส่งเอกสาร
        </h2>
        <p className="text-[#02345d] text-base leading-relaxed mb-4 text-center">
        ส่งเอกสารเพิ่มเติมง่ายๆ ผ่านอีเมลของเรา
        </p>

        <p className="text-[#02345d] text-base text-center">inXX@ach.co.th</p>

        <div className="flex justify-center mt-4">
          <a
            href="mailto:inXX@ach.co.th?subject=ส่งเอกสารเพิ่มเติม"
            className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-600/50 font-medium rounded-full text-base px-5 py-3 text-center mb-2 transition-all duration-300"
          >
            ส่งเอกสาร
          </a>
        </div>
      </div>
    </div>
  );
}
