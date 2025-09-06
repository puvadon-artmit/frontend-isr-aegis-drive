"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { AiFillCar, AiOutlineQuestionCircle } from "react-icons/ai";
import { FaShuttleVan } from "react-icons/fa";
import { MdElectricCar } from "react-icons/md";

export default function Content() {
  const [carCounts, setCarCounts] = useState({
    car: 0,
    ev: 0,
    van: 0,
  });
  const [questionCounts, setQuestionCounts] = useState(0);

  useEffect(() => {
    const fetchCarCounts = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-count-car`
        );
        setCarCounts(response.data.car_type_count);
      } catch (error) {
        console.error("Failed to fetch car counts:", error);
      }
    };

    fetchCarCounts();
  }, []);

  useEffect(() => {
    const fetchUserQuestionsCounts = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}user-question/get-count-user-question`
        );
        setQuestionCounts(response.data.total_user_questions);
      } catch (error) {
        console.error("Failed to fetch user questions count:", error);
      }
    };

    fetchUserQuestionsCounts();
  }, []);

  return (
    <div className="w-full p-4">
      <div className="grid grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="p-4 bg-gradient-to-b from-white via-gray-100 to-gray-200 border border-gray-300 rounded-md flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-lg">
          <div className="bg-gradient-to-r from-[#02345d] to-[#045da0] p-2 rounded-full shadow-lg">
            <AiFillCar className="text-[#d7d7d7] text-3xl" />
          </div>

          <p className="text-center text-black">ข้อมูลรถยนต์</p>
          <p className="text-sm text-gray-500 mt-1">{`มีทั้งหมด ${carCounts.car} รายการ`}</p>
        </div>

        {/* Card 2 */}
        <div className="p-4 bg-gradient-to-b from-white via-gray-100 to-gray-200 border border-gray-300 rounded-md flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-lg">
          <div className="bg-gradient-to-r from-[#02345d] to-[#045da0] p-2 rounded-full shadow-lg">
            <MdElectricCar className="text-[#d7d7d7] text-3xl" />
          </div>

          <p className="text-center text-black">ข้อมูลรถ EV</p>
          <p className="text-sm text-gray-500 mt-1">{`มีทั้งหมด ${carCounts.ev} รายการ`}</p>
        </div>

      
        {/* Card 3 */}

        <div className="p-4 bg-gradient-to-b from-white via-gray-100 to-gray-200 border border-gray-300 rounded-md flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-lg">
          <div className="bg-gradient-to-r from-[#02345d] to-[#045da0] p-2 rounded-full shadow-lg">
            <FaShuttleVan className="text-[#d7d7d7] text-3xl" />
          </div>

          <p className="text-center text-black">ข้อมูลรถตู้</p>
          <p className="text-sm text-gray-500 mt-1">{`มีทั้งหมด ${carCounts.van} รายการ`}</p>
        </div>



        {/* Card 4 */}

        <div className="p-4 bg-gradient-to-b from-white via-gray-100 to-gray-200 border border-gray-300 rounded-md flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-lg">
          <div className="bg-gradient-to-r from-[#02345d] to-[#045da0] p-2 rounded-full shadow-lg">
            <AiOutlineQuestionCircle className="text-[#d7d7d7] text-3xl" />
          </div>

          <p className="text-center text-black">ร้องเรียน</p>
          <p className="text-sm text-gray-500 mt-1">{`มีทั้งหมด ${questionCounts} รายการ`}</p>
        </div>
      </div>
    </div>
  );
}
