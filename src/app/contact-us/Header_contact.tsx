"use client";
import React from "react";
import { motion } from "framer-motion";
import Box from "@mui/material/Box";
import Image from "next/image";
import Paper_airplane from "../image/contact/paper-airplane.png";
import SendIcon from '@mui/icons-material/Send';
import Dialog_query from "./Dialog_query";
import Link from 'next/link'

export default function Header_contact() {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        height: "100%",
        px: { xs: 2, sm: 3, md: 4 },
        position: "relative",
      }}
    >
      {/* รูปภาพ */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="relative lg:ml-[800px] ml-0"
      >
        <Box
          sx={{
            display: { xs: "none", md: "block" },
          }}
        >
          <Image
            src={Paper_airplane}
            className="relative"
            width={200}
            alt="Paper airplane"
          />
        </Box>
      </motion.div>

      {/* ข้อความ */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative lg:absolute"
      >
        <h1 className="flex justify-center items-center text-center font-bold text-[#00345c] m-0 text-[30px] md:text-center lg:text-[50px]">
          เรายินดีช่วยตอบคำถามของคุณ
        </h1>

        <div
          className="mt-4 mb-8"
        >
          <p className="text-center text-lg sm:text-xl md:text-2xl text-black">
            หากคุณมีข้อสงสัยหรือคำถามเกี่ยวกับบริการของ AegisDrive
          </p>
          <p className="text-center text-lg sm:text-xl md:text-2xl text-black">
            ไม่ว่าจะเป็นคำถามเกี่ยวกับประกันหรือกรมธรรม์
            เรายินดีให้คำปรึกษาเสมอ!
          </p>
        </div>
      
        <Link href="/questions">
        <button
            type="button"
            className="text-white bg-[#00345c] hover:bg-[#9c9c9c] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
          >
           คำถามที่พบบ่อย
          </button>
        </Link>
      </motion.div>
    </Box>
  );
}
