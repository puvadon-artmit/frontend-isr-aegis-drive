"use client"
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Happy from '../image/about/happy.svg';



export default function Section_detail() {
  return (
<Grid container justifyContent="center" alignItems="center" textAlign="center">
  <Grid item xs={12} md={6}>
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        color: '#02345d',
        height: 'auto', 
        padding: '40px',
        marginTop: { xs: '40px', md: '80px' }, 
        // marginBottom: { xs: '100px', md: '220px' } 
      }}
    >
     <p className="font-bold text-3xl md:text-4xl mt-5">
        เราอยากให้การซื้อประกันออนไลน์
      </p>
      <p className="font-bold text-3xl md:text-4xl text-[#898886]">
        เป็นเรื่องเข้าใจง่าย
      </p>
      <p className="font-bold text-xl md:text-4xl text-black">
        สำหรับเหล่า AegisDriveอย่างคุณ
      </p>

      <p className="text-base md:text-lg mt-5 text-black px-2 md:px-0">
        เราจึงอยากเป็นทางเลือกใหม่ให้คุณซื้อประกันได้ทุกที่ในราคาที่คุ้มค่า
        ไม่ต้องรอคนโทรหา อยากได้เมื่อไหร่ก็ซื้อได้ทันที ทั้งประกันรถยนต์ ประกันเดินทาง
        ประกันสุขภาพ ประกันอุบัติเหตุ มีคำถามแค่ทักมา เรายินดีช่วยเหลือ
        ตลอด 24 ชั่วโมงนะ :)
      </p>
    </Box>
  </Grid>
</Grid>


  );
}