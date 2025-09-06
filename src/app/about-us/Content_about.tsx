"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import AD from "../image/Aegis-Drive-White.png";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function Content_about() {
  const isMobile = useMediaQuery("(max-width:600px)");
  return (
    <Grid
    container
    justifyContent="center"
    alignItems="center"
    textAlign="center"
  >
    <Grid item xs={12} md={6}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "#02345d",
          height: { xs: "40vh", md: "35vh" }, 
          marginTop: { xs: "20px", md: "80px" }, 
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          
                <Typography
          sx={{
            fontSize: { xs: "28px", md: "40px" },
            fontWeight: "bold", 
            background: "linear-gradient(90deg, rgba(255, 0, 150, 1) 0%, rgba(0, 204, 255, 1) 100%)", 
            WebkitBackgroundClip: "text", 
            color: "transparent", 
            textShadow: "2px 2px 5px rgba(0, 0, 0, 0.3)",
            letterSpacing: "0.5px",
            animation: "textGlow 1.5s ease-in-out infinite alternate", 
          }}
        >
          Hi We re
        </Typography>
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "24px", md: "60px" }, // ปรับขนาดตัวอักษรตามขนาดหน้าจอ
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              color: "#00345c",
              textAlign: "center", // ปรับข้อความให้อยู่กลาง
            }}
          >
            {/* <Image
              src={AD}
              alt="HeyGoody Logo"
              width={55}
              height={55}
              style={{ marginRight: "20px" }}
            /> */}
            Aegis{" "}
            <span style={{ color: "#888888", marginLeft: "8px" }}>
            Drive
            </span>
          </Typography>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
           <p className="text-base md:text-lg mt-5 text-black px-2 md:px-0">
           ISR BY AD ประกันออนไลน์ที่ เข้าใจ คุณที่สุด! ไม่มีโทรจิก ซื้อเองได้ 
            <br />
            สงสัยอะไรทักเราได้ 24 ชม. #ตอบแชทเร็วมาก
          </p>
        </motion.div>
      </Box>
    </Grid>
  </Grid>
  
  );
}
