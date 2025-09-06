"use client";
import { Grid, Typography } from "@mui/material";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import requirements from "../image/about/requirements.png";
import Link from "next/link";
import "../css/button-chek.css";

export default function What_about() {
  return (
    <div className="flex justify-center p-4">
      <div className="max-w-5xl w-full bg-white shadow-lg rounded-lg overflow-hidden my-4 relative">
        <div className="px-4 sm:px-8 py-8 relative z-10 bg-gradient-to-r from-[#02345d] to-[#003761]">
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <h1 className="text-3xl sm:text-4xl text-white text-center">
                ซื้อง่าย คุ้มครองทันที
              </h1>
              <p className="text-base sm:text-xl text-white text-center mt-4">
                ค้นหาประกันที่ตอบโจทย์ไลฟ์สไตล์ของคุณได้ที่ ISR BY Aegis Drive วันนี้!{" "}
                <br />
                หากมีคำถาม หรือข้อสงสัย ทีมงานของเราพร้อมให้คำปรึกษาตลอด 24
                ชั่วโมง
              </p>

              <div className="flex items-center justify-center mt-8">
                <Link href="/check-insurance">
                  {/* <p className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm sm:text-base px-5 py-3 text-center me-2 mb-2">
                                    เช็คราคาเบี้ยประกันรถยนต์ <ArrowForwardIcon />
                                </p> */}

                  <button className="button-check-price">
                    เช็คราคาเบี้ยประกันรถยนต์
                  </button>
                </Link>
              </div>
            </Grid>

            <Grid item xs={12} md={4} className="flex justify-center">
              <Image
                src={requirements}
                alt="Requirements"
                width={220}
                height={220}
              />
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
}
