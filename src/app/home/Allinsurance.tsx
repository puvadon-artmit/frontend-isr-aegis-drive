"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import { motion } from "framer-motion";

// นำเข้ารูปภาพ SVG
import Thanachart from "../image/insurance/thanachart.svg";
import Viriyah from "../image/insurance/viriyah.svg";
import Allianz from "../image/insurance/allianz-ayudhya.svg";
import Bangkok from "../image/insurance/bangkok.svg";
import Thaivivat from "../image/insurance/thaivivat.svg";
import Tip from "../image/insurance/tip.svg";
import Muangthai from "../image/insurance/muangthai.svg";
import Msig from "../image/insurance/msig.svg";
import Tokyomari from "../image/insurance/tokyomarinekumpai.svg";
import Lmg from "../image/insurance/lmg.svg";
import Kpi from "../image/insurance/kpi.svg";
import Sompo from "../image/insurance/sompo.svg";
import Chubb from "../image/insurance/chubb.svg";
import Ergo from "../image/insurance/ergo.svg";
import Axa from "../image/insurance/axa.svg";

const brands = [
  { id: 1, src: Thanachart, alt: "Thanachart" },
  { id: 2, src: Viriyah, alt: "Viriyah" },
  { id: 3, src: Allianz, alt: "Allianz" },
  { id: 4, src: Bangkok, alt: "Bangkok" },
  { id: 5, src: Thaivivat, alt: "Thaivivat" },
  { id: 6, src: Tip, alt: "Tip" },
  { id: 7, src: Muangthai, alt: "Muangthai" },
  { id: 8, src: Msig, alt: "Msig" },
  { id: 9, src: Tokyomari, alt: "Tokyomari" },
  { id: 10, src: Lmg, alt: "Lmg" },
  { id: 11, src: Kpi, alt: "Kpi" },
  { id: 12, src: Sompo, alt: "Sompo" },
  { id: 13, src: Chubb, alt: "Chubb" },
  { id: 14, src: Ergo, alt: "Ergo" },
  { id: 15, src: Axa, alt: "Axa" },
];

export default function Allinsurance() {
  return (
    <Container style={{ marginTop: "80px" }}>
      <Grid container spacing={1}>
        <Grid item xs={12} sm={4}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
           <h2 className="text-3xl font-extrabold text-gray-900 mb-4 sm:mb-4 sm:text-4xl">
          ชอบประกันบริษัทไหน
          </h2>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-4 sm:text-4xl">
          <span style={{ color: "#888888" }}>ก็เลือกได้</span>
              <span> </span>
              <span style={{ fontWeight: "bold", color: "#00345c"}}>
                ตามใจคุณ
              </span>
          </h2>
          <p className="text-sm text-gray-600 sm:text-lg">
          AegisDriveมอบความคุ้มครองที่ตอบโจทย์ 
          </p>
          <p className="text-sm text-gray-600 sm:text-lg">
          จากหลายบริษัทประกันชั้นนำ 
          </p>
        
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={8}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginTop: "10px" }}
          >
            <Grid container spacing={2}>
              {brands.map((brand) => (
                <Grid item xs={4} md={2} key={brand.id}>
                  <Image
                    src={brand.src}
                    width={120}
                    height={120}
                    alt={brand.alt}
                    loading="lazy"
                  />
                </Grid>
              ))}
            </Grid>
          </motion.div>
        </Grid>
      </Grid>
    </Container>
  );
}
