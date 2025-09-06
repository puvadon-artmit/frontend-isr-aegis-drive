"use client"
import React from 'react'
import Container from '@mui/material/Container';

export default function Header_NV() {
  return (
      <Container maxWidth="sm" sx={{ padding: {xs: "80px", sm: "130px", md: "140px", xl: "35px",
        '@media (min-width: 1636px)': {
          padding: "135px", 
        }, },}}>
     
      </Container>
  );
}

