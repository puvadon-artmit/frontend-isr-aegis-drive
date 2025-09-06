"use client";
import React, { useEffect, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import axios from 'axios';
import { Kanit } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const theme = createTheme({
  typography: {
    fontFamily: kanit.style.fontFamily,
  },
});

export default function Content() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}user-question/get-user-question`);
        setData(response.data); 
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const columns = [
    {
      header: 'Real Name',
      accessorKey: 'real_name',
    },
    {
      header: 'Policy Number',
      accessorKey: 'policy_number',
    },
    {
      header: 'Phone Number',
      accessorKey: 'phone_number',
    },
    {
      header: 'Email',
      accessorKey: 'email',
    },
    {
      header: 'Detail Question',
      accessorKey: 'deteil_question',
    },
    {
      header: 'Status',
      accessorKey: 'Status',
    },
    {
      header: 'Created At',
      accessorKey: 'created_at',
    },
  ];

  return (
    <ThemeProvider theme={theme}>
    <div>
        <h1 className='text-center text-xl text-black mb-4'>คำร้องเรียนจากผู้ใช้</h1>
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6" />
      <MaterialReactTable
        columns={columns}
        data={data} 
        enableSorting={true} 
        enablePagination={true} 
      />
    </div>
    </ThemeProvider>
  );
}
