"use client";
import React from "react";
import Image from "next/image";
import Team from "../image/team/19033_1724468461136.jpg";
import { useMediaQuery } from '@mui/material';
import { motion } from "framer-motion";

export default function Team_isr() {
  const isTablet = useMediaQuery('(max-width: 1024px)');

  return (
    <div className="bg-[#02345d] flex flex-col md:flex-row px-6 md:px-12 py-8 md:py-16">
      <motion.div 
        className={`flex-1 flex justify-center items-center ${isTablet ? 'mb-10' : ''}`} 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
      >
        <div className={`bg-white p-6 md:p-28 rounded-lg shadow-lg flex ${isTablet ? 'flex-col' : 'md:flex-row'} items-center space-y-6 md:space-y-0 md:space-x-8`}>
          <div>
            <p className="font-bold text-4xl md:text-5xl text-[#02345d] leading-tight md:leading-snug">
              ISR team
            </p>
            <p className="text-[#02345d] text-base md:text-lg leading-relaxed md:leading-loose mt-4">
              ISR เกิดจากคนเพียงไม่กี่คน จนรวมทีมเป็น Avengers ที่มีนักคิด นักเขียน นักสร้าง
              นักวางแผน นักออกแบบ นักวิเคราะห์ นักเรียน(รู้) และ นักรัก(ลูกค้า) 
              เราอยากลองทำอะไรใหม่ ๆ ให้สะเทือนวงการประกัน และมีความเชื่อว่า
              เมื่อไหร่ที่ทุกพลังรวมกันย่อมสร้างคลื่นแห่งความเปลี่ยนแปลงที่ใหญ่เกินตัวได้เสมอ
            </p>
          </div>

          {/* ฝั่งรูปภาพ */}
          <motion.div 
            className="flex justify-center items-center" 
            initial={{ opacity: 0, scale: 0.9 }} 
            animate={{ opacity: 1, scale: 1 }} 
            transition={{ duration: 0.5 }} 
          >
            <Image src={Team} style={{ borderRadius: "10px" }} className={`${isTablet ? 'mt-10' : ''}`} alt="team Aegis Drive Logo" width={2400} height={800} />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
