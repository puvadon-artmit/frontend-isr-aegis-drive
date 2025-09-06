"use client";
import React from "react";
import LOGOAegisDrive from "../image/Aegis-Drive-White.png";
import Image from "next/image";
import Facebook from "../image/icon_footer/facebook.png";
import Line from "../image/icon_footer/line.png";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#02345d] mt-8">
      <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
        <div className="md:flex md:justify-between">
          <div className="mb-6 md:mb-0">
            <a href="/" className="flex items-center">
              <Image
                src={LOGOAegisDrive}
                className="me-3"
                width={120}
                height={120}
                alt="AegisDrive Logo"
              />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-200 uppercase dark:text-white">
                หน้าหลัก
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium ">
                <li className="mb-4">
                  <Link
                    href={"/about-us"}
                    className="hover:text-white hover:underline"
                  >
                    เกี่ยวกับเรา
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/contact-us"}
                    className="hover:text-white hover:underline"
                  >
                    ติดต่อเรา
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/contact-garage"}
                    className="hover:text-white hover:underline"
                  >
                    ค้นหาอู่ซ่อม
                  </Link>
                </li>
                <li>
                  <Link
                    href={{
                      pathname: "/article",
                      query: { type: "highlighted" },
                    }}
                    className="hover:text-white hover:underline"
                  >
                    บทความ
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-200 uppercase dark:text-white">
                ประกันรถยนต์ทั้งหมด
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  <Link
                    href={"/check-insurance"}
                    className="hover:text-white hover:underline"
                  >
                    ประกันรถยนต์
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/check-insurance/electric-car"}
                    className="hover:text-white hover:underline"
                  >
                    ประกันรถ EV
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/check-insurance/van"}
                    className="hover:text-white hover:underline"
                  >
                    ประกันรถตู้
                  </Link>
                </li>
                <li className="mb-4">
                  <a href="/" className="hover:underline">
                    ต่อ พรบ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="mb-6 text-sm font-semibold text-gray-200 uppercase dark:text-white">
                ศูนย์ช่วยเหลือ
              </h2>
              <ul className="text-gray-500 dark:text-gray-400 font-medium">
                <li className="mb-4">
                  {/* <a href="#" className="hover:underline">
                เคลมประกันรถยนต์
                </a> */}
                </li>
                <li className="mb-4">
                  <Link
                    href={"/questions"}
                    className="hover:text-white hover:underline"
                  >
                    คำถามที่พบบ่อย
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/how-to-buy-car-insurance"}
                    className="hover:text-white hover:underline"
                  >
                    วิธีซื้อประกันรถยนต์
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/check-policy"}
                    className="hover:text-white hover:underline"
                  >
                    ตรวจสอบกรมธรรม์
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/contact-us"}
                    className="hover:text-white hover:underline"
                  >
                    ติดต่อเรา
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/insurance-claim"}
                    className="hover:text-white hover:underline"
                  >
                    เคลมประกัน
                  </Link>
                </li>
                <li className="mb-4">
                  <Link
                    href={"/promotion"}
                    className="hover:text-white hover:underline"
                  >
                    โปรโมชั่น
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-600 lg:my-8" />
        <div className="sm:flex sm:items-center sm:justify-between">
          <span className="text-sm text-gray-500 sm:text-center dark:text-gray-400">
            aegis drive public company limited
          </span>
          <div className="flex mt-4 sm:justify-center sm:mt-0">
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white"
            >
              <Image
                src={Facebook}
                className="me-3"
                width={20}
                height={20}
                alt="Facebook Logo"
              />
              <span className="sr-only">Facebook page</span>
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-gray-900 dark:hover:text-white ms-5"
            >
              <Image
                src={Line}
                className="me-3"
                width={20}
                height={20}
                alt="Line Logo"
              />
              <span className="sr-only">Discord community</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
