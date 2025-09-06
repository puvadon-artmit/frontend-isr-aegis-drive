"use client";
import { Grid } from "@mui/material";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Link from "next/link";
import claim from "../image/claim/contract.png";

export default function CardClaim() {
  return (
    <div className="flex justify-center">
      <div className="max-w-2xl w-full bg-white shadow-lg rounded-lg overflow-hidden my-4 relative">
        <div className="px-4 sm:px-8 py-8 relative z-10 bg-gradient-to-r from-[#02345d] to-[#003761]">
          <Grid
            container
            spacing={2}
            className="flex flex-col md:flex-row md:items-center"
          >
            {/* Text Content */}
            <Grid item xs={12} md={8} className="order-2 md:order-1">
              <h1 className="text-lg sm:text-lg text-white text-center">
                คุณมั่นใจได้เลยว่า การเคลมกับเราไม่ยุ่งยาก แค่ปลายนิ้วสัมผัส ทุกขั้นตอนจะได้รับการดูแลอย่างมืออาชีพ
              </h1>
              <div className="flex items-center justify-center mt-8 md:mt-6 md:justify-center">
                <Link href="/insurance-claim/claim-process">
                  <p className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm sm:text-base px-5 py-3 text-center">
                    เช็คขั้นตอนการแจ้งเคลมอย่างละเอียด 
                  </p>
                </Link>
              </div>
            </Grid>

            {/* Image */}
            <Grid
              item
              xs={12}
              md={4}
              className="flex justify-center order-1 md:order-2 mb-4 md:mb-0"
            >
              <Image
                src={claim}
                alt="claim"
                width={100}
                height={100}
                className="h-24 w-24"
              />
            </Grid>
          </Grid>
        </div>
      </div>
    </div>
  );
}
