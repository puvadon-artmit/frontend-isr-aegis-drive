import React from "react";
import Link from "next/link";

export default function Card_Alert() {
  return (
    <div className="w-80 h-44 bg-white flex flex-col items-center justify-center p-5 gap-2 shadow-2xl rounded-2xl mt-4">
      <p className="text-gray-600 text-base font-semibold text-center">
       ไม่พบแผนประกันที่คุณต้องการในขณะนี้ โปรดเลือกแผนประกันอื่น
      </p>
      <div className="flex flex-col gap-1 mt-4">
        <Link href="/check-insurance">
          <button
            type="button"
            className="bg-white text-center w-48 rounded-2xl h-14 relative text-black text-xl font-semibold border-4  group border-gray-200"
          >
            <div className="bg-green-400 rounded-xl h-12 w-1/4 grid place-items-center absolute left-0 top-0 group-hover:w-full z-10 duration-500">
              <svg
                width="25px"
                height="25px"
                viewBox="0 0 1024 1024"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill="#000000"
                  d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
                ></path>
                <path
                  fill="#000000"
                  d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
                ></path>
              </svg>
            </div>
            <p className="translate-x-4">เลือกใหม่</p>
          </button>
        </Link>
      </div>
    </div>
  );
}
