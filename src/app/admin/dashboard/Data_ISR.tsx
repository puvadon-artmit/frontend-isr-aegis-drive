"use client";
import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { MenuItem, Select, FormControl, InputLabel } from '@mui/material';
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


ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Data_ISR() {
  const salesData = [
    { year: 2023, month: 'January', sales: 30, type: 'Car', insurance: 'ชั้น 1' },
    { year: 2023, month: 'February', sales: 40, type: 'Car', insurance: 'ชั้น 2+' },
    { year: 2023, month: 'March', sales: 25, type: 'EV', insurance: 'ชั้น 1' },
    { year: 2023, month: 'April', sales: 50, type: 'Van', insurance: 'ชั้น 3+' },
    { year: 2023, month: 'May', sales: 15, type: 'Car', insurance: 'ชั้น 2' },
    { year: 2023, month: 'June', sales: 20, type: 'Car', insurance: 'ชั้น 3' },
    { year: 2024, month: 'January', sales: 35, type: 'EV', insurance: 'ชั้น 1' },
    { year: 2024, month: 'February', sales: 45, type: 'Van', insurance: 'ชั้น 2+' },
  ];

  const [selectedYear, setSelectedYear] = useState(2023);
  const [selectedType, setSelectedType] = useState('All');
  const [selectedInsurance, setSelectedInsurance] = useState('All'); 


  const filteredSalesData = salesData.filter(data => 
    data.year === selectedYear &&
    (selectedType === 'All' || data.type === selectedType) &&
    (selectedInsurance === 'All' || data.insurance === selectedInsurance)
  );

  const chartData = {
    labels: filteredSalesData.map(data => data.month),
    datasets: [
      {
        label: 'จำนวนแผนประกันที่ขายได้',
        data: filteredSalesData.map(data => data.sales),
        backgroundColor: 'rgba(1,52,93,255)',
      },
    ],
  };

  return (
    <ThemeProvider theme={theme}>
    <div className="flex flex-col p-4 text-black">

<div className="flex space-x-2 mb-4 justify-center pl-60 pr-60">
  {/* Year Filter */}
  <FormControl size="small" fullWidth>
    <InputLabel>ปี</InputLabel>
    <Select
      value={selectedYear}
      onChange={(e) => setSelectedYear(Number(e.target.value))}
      label="ปี"
      className="p-1"
    >
      <MenuItem value={2023}>2023</MenuItem>
      <MenuItem value={2024}>2024</MenuItem>
    </Select>
  </FormControl>

  {/* Type Filter */}
  <FormControl size="small" fullWidth>
    <InputLabel>ประเภท</InputLabel>
    <Select
      value={selectedType}
      onChange={(e) => setSelectedType(e.target.value)}
      label="ประเภท"
      className="p-1"
    >
      <MenuItem value="All">ทั้งหมด</MenuItem>
      <MenuItem value="Car">รถยนต์</MenuItem>
      <MenuItem value="EV">รถ EV</MenuItem>
      <MenuItem value="Van">รถตู้</MenuItem>
    </Select>
  </FormControl>

  {/* Insurance Filter */}
  <FormControl size="small" fullWidth>
    <InputLabel>ประกันภัย</InputLabel>
    <Select
      value={selectedInsurance}
      onChange={(e) => setSelectedInsurance(e.target.value)}
      label="ประกันภัย"
      className="p-1"
    >
      <MenuItem value="All">ทั้งหมด</MenuItem>
      <MenuItem value="ชั้น 1">ประกันภัยชั้น 1</MenuItem>
      <MenuItem value="ชั้น 2+">ประกันภัยชั้น 2+</MenuItem>
      <MenuItem value="ชั้น 2">ประกันภัยชั้น 2</MenuItem>
      <MenuItem value="ชั้น 3+">ประกันภัยชั้น 3+</MenuItem>
      <MenuItem value="ชั้น 3">ประกันภัยชั้น 3</MenuItem>
    </Select>
  </FormControl>
</div>

      {/* Split into two columns: Sales Data and Graph */}
      <div className="flex flex-row space-x-4">
        {/* Sales Data Section */}
        <div className="flex-1 p-4 bg-white border border-gray-300 rounded-md shadow-lg">
          <h2 className="text-xl font-semibold mb-4">ข้อมูลการขาย</h2>
          <table className="min-w-full border-collapse border border-gray-300">
            <thead>
              <tr>
                <th className="border border-gray-300 p-2">เดือน</th>
                <th className="border border-gray-300 p-2">จำนวนแผนประกัน</th>
              </tr>
            </thead>
            <tbody>
              {filteredSalesData.map((data, index) => (
                <tr key={index} className="hover:bg-gray-100">
                  <td className="border border-gray-300 p-2">{data.month}</td>
                  <td className="border border-gray-300 p-2">{data.sales} แผนประกันภัย</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Graph Section */}
        <div className="flex-1 p-4 bg-white border border-gray-300 rounded-md shadow-lg">
          <h2 className="text-xl font-semibold mb-4">กราฟข้อมูลการขาย</h2>
          <Bar data={chartData} options={{ responsive: true }} />
        </div>
      </div>
    </div>
    </ThemeProvider>
  );
}
