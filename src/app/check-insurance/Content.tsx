import React from "react";
import "../css/card-car.css";
import Image from "next/image";
import WhellCar from "../image/check-insurance/alloy-wheel.png";
import CarIcon from "../image/check-insurance/sports-car.png";
import CarEVIcon from "../image/check-insurance/electric-car.png";
import VanIcon from "../image/check-insurance/van.png";
import Link from "next/link";

export default function Content() {
  return (
    <div className="flex justify-center gap-10 flex-wrap">
      <div className="card-car">
        <div className="svgContainer relative flex items-center justify-center">
          <Image
            src={WhellCar}
            width={50}
            height={50}
            alt="WheelCar"
            className="svg-icon wheel absolute left-[35px]"
          />

          <Image
            src={CarIcon}
            width={100}
            height={100}
            alt="CarIcon"
            className="svg-icon car"
          />
        </div>

        <div className="card-info">
          <p className="text-xl">ประกันรถยนต์</p>
          <p>รถเก๋ง / กระบะ 4 ประตู / รถตู้ ไม่เกิน 7 ที่นั่ง</p>
          <Link href="/check-insurance/car">
            <button
              className="cursor-pointer transition-all bg-blue-500 text-white px-6 py-2 rounded-lg
          border-blue-600
          border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
          active:border-b-[2px] active:brightness-90 active:translate-y-[2px]"
            >
              เช็คราคา
            </button>
          </Link>
        </div>
      </div>

      <div className="card-car">
        <div className="svgContainer relative flex items-center justify-center">
          <Image
            src={WhellCar}
            width={50}
            height={50}
            alt="WheelCar"
            className="svg-icon wheel absolute left-[35px]"
          />

          <Image
            src={CarEVIcon}
            width={100}
            height={100}
            alt="CarIcon"
            className="svg-icon car"
          />
        </div>

        <div className="card-info">
          <p className="text-xl">รถไฟฟ้า EV</p>
          <p>ไม่เกิน 7 ที่นั่ง</p>
          <Link href="/check-insurance/electric-car">
            <button
              className="cursor-pointer transition-all bg-blue-500 text-white px-6 py-2 rounded-lg
          border-blue-600
          border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
          active:border-b-[2px] active:brightness-90 active:translate-y-[2px]"
            >
              เช็คราคา
            </button>
          </Link>
        </div>
      </div>

      <div className="card-car">
        <div className="svgContainer relative flex items-center justify-center">
          <Image
            src={WhellCar}
            width={50}
            height={50}
            alt="WheelCar"
            className="svg-icon wheel absolute left-[35px]"
          />

          <Image
            src={VanIcon}
            width={100}
            height={100}
            alt="CarIcon"
            className="svg-icon car"
          />
        </div>

        <div className="card-info">
          <p className="text-xl">ประกันรถยนต์</p>
          <p>เกิน 7 ที่นั่ง</p>
          <Link href="/check-insurance/van">
            <button
              className="cursor-pointer transition-all bg-blue-500 text-white px-6 py-2 rounded-lg
          border-blue-600
          border-b-[4px] hover:brightness-110 hover:-translate-y-[1px] hover:border-b-[6px]
          active:border-b-[2px] active:brightness-90 active:translate-y-[2px]"
            >
              เช็คราคา
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
