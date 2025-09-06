"use client";
import React from "react";
import Image from "next/image";
import Team from "../image/claim/dFQROr7oWzulq5Fa5KwQGt2GobmvAyldDw8tauZ0jsHkT3tH5xOFe5YvOeH3IHTzLhH.webp";
import { motion } from "framer-motion";
import CardClaim from "./CardClaim";

export default function Topic() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-[#888888] to-[#888888] py-24 px-8 flex flex-col items-center">
      <motion.div
        className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        {/* ข้อความ */}
        <div className="w-full lg:w-1/2 text-center lg:text-left space-y-6">
          <p className="text-4xl sm:text-5xl font-bold text-white">
            เรามั่นใจในทุกขั้นตอนการเคลม
          </p>
          <p className="text-base sm:text-lg text-gray-200">
            ก้าวสู่ความสะดวกสบายในการเคลมประกันแบบทันที โดยการอัปเดตสถานะการเคลมแบบ Real-time ทำให้คุณมั่นใจได้ในทุกขั้นตอน 
            เราพร้อมให้บริการอย่างรวดเร็วและง่ายดาย
          </p>
        </div>

        {/* ภาพ */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Image
            src={Team}
            alt="team image"
            className="rounded-xl shadow-2xl"
            width={1200}
            height={800}
          />
        </motion.div>
      </motion.div>

      {/* ปุ่ม Call to Action */}
      <div className="mt-12 text-center">
      <CardClaim/>
      </div>
    </div>
  );
}
