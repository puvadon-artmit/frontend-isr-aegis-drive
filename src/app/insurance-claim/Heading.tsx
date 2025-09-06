"use client";
import React from "react";
import { motion } from "framer-motion";
import { FaCarCrash, FaTools, FaPhoneAlt } from "react-icons/fa"; 
import Claim from "../image/claim/Accident-Claims-Personal-Injury.jpg"
import Repair from "../image/claim/car-repair-after-accident-02-1000x667.jpg"
import Callcenter from "../image/claim/call-center-automation1.jpg"

import Image from "next/image";
import "../css/background.css"

export default function ClaimBoxes() {
  return (
    <div className="min-h-1.5 bg-[#02345d] flex flex-col items-center">
  <div className="py-16 px-6">
      <h2 className="text-white text-3xl md:text-4xl font-bold text-center mb-4">
        การเคลมประกันของเรา
      </h2>
      <p className="text-white text-base md:text-lg opacity-80 text-center mb-8">
        เราพร้อมช่วยเหลือคุณในทุกขั้นตอนของการเคลมประกัน ไม่ว่าจะเป็นการเคลมอุบัติเหตุ การซ่อมแซม หรือการบริการอื่น ๆ
      </p>

      {/* กล่อง 3 กล่อง */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-screen-lg">
        {/* กล่อง 1 - การเคลมอุบัติเหตุ */}
        <motion.div
          className="bg-white p-6 rounded-lg shadow-xl text-center transform transition duration-300 hover:scale-105 relative group overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FaCarCrash className="text-[#4285F4] text-4xl mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold text-[#02345d] mb-2">
            การเคลมอุบัติเหตุ
          </h3>
          <p className="text-gray-600">
            เคลมง่ายและรวดเร็ว เพียงแค่แจ้งข้อมูลและเอกสารที่จำเป็น เราจะจัดการให้คุณทุกขั้นตอน
          </p>

          {/* ภาพ Claim */}
          <motion.div
            className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            <Image
              src={Claim}
              alt="Claim Image"
              className="rounded-lg object-cover w-full h-full mix-blend-multiply opacity-15 no-drag"
            />
          </motion.div>
        </motion.div>


        {/* กล่อง 2 - การเคลมซ่อมรถ */}
        <motion.div
         className="bg-white p-6 rounded-lg shadow-xl text-center transform transition duration-300 hover:scale-105 relative group overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <FaTools className="text-[#0f3460] text-4xl mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold text-[#02345d] mb-2">การเคลมซ่อมรถ</h3>
          <p className="text-gray-600">
            บริการซ่อมแซมที่มีคุณภาพ ที่ศูนย์บริการที่ได้รับการรับรองจากเรา
          </p>

          <motion.div
            className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            <Image
              src={Repair}
              alt="Repair Image"
              className="rounded-lg object-cover w-full h-full mix-blend-multiply opacity-30"
            />
          </motion.div>
        </motion.div>

        {/* กล่อง 3 - การติดต่อ */}
        <motion.div
           className="bg-white p-6 rounded-lg shadow-xl text-center transform transition duration-300 hover:scale-105 relative group overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <FaPhoneAlt className="text-[#34a853] text-4xl mb-4 mx-auto" />
          <h3 className="text-2xl font-semibold text-[#02345d] mb-2">ติดต่อเรา</h3>
          <p className="text-gray-600">
            ติดต่อเราผ่านทางโทรศัพท์หรืออีเมล เพื่อให้การเคลมของคุณเป็นเรื่องง่าย
          </p>

          <motion.div
            className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            <Image
              src={Callcenter}
              alt="Callcenter Image"
              className="rounded-lg object-cover w-full h-full mix-blend-multiply opacity-30"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
    </div>
  );
}
