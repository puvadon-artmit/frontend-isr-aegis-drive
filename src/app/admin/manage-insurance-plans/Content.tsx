"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { MaterialReactTable } from "material-react-table";
import Image from "next/image";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import Add_InsurancePlans from "./Add_InsurancePlans";
import Update_InsurancePlans from "./Update_InsurancePlans";
import { Kanit } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Link from "next/link";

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
  const [insuranceData, setInsuranceData] = useState<InsuranceData[]>([]);
  const [companies, setCompanies] = useState<InsuranceCompany[]>([]);
  const [filteredData, setFilteredData] = useState<InsuranceData[]>([]);
  const [selectedCompany, setSelectedCompany] = useState<string>("");
  const [selectedLevel, setSelectedLevel] = useState<string>("");
  const [isFiltered, setIsFiltered] = useState<boolean>(false);

  useEffect(() => {
    const fetchInsuranceData = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/get-plan-insurance-admin`
        );
        setInsuranceData(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    const fetchInsuranceCompanies = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-company/get-insurance-company`
        );
        setCompanies(response.data);
      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };

    fetchInsuranceData();
    fetchInsuranceCompanies();
  }, []);

  const filterData = () => {
    let filtered = insuranceData;
    if (selectedCompany) {
      filtered = filtered.filter((item) => item.company === selectedCompany);
    }
    if (selectedLevel) {
      filtered = filtered.filter(
        (item) => item.level.toString() === selectedLevel
      );
    }

    setFilteredData(filtered);
    setIsFiltered(true);
  };

  const resetFilters = () => {
    setSelectedCompany("");
    setSelectedLevel("");
    setFilteredData(insuranceData);
    setIsFiltered(false);
  };

  const columns = [
    {
      accessorKey: "insurance_company_image",
      header: "โลโก้บริษัท",
      Cell: ({ cell }: { cell: { getValue: () => string } }) => (
        <Image
          src={cell.getValue()}
          alt="โลโก้บริษัท"
          width={50}
          height={50}
          layout="intrinsic"
          className="rounded-lg"
        />
      ),
    },
    // { accessorKey: "plan_id", header: "plan_id" },
    { accessorKey: "company", header: "บริษัทประกันภัย" },
    { accessorKey: "price", header: "ราคา" },
    { accessorKey: "level", header: "ระดับประกันภัย" },
    { accessorKey: "repair", header: "การซ่อม" },
    { accessorKey: "fund", header: "ทุนประกันภัย" },
    { accessorKey: "first_damages", header: "ค่าเสียหายส่วนแรก" },
    {
      accessorKey: "extras",
      header: "ความคุ้มครองเพิ่มเติม",
      Cell: ({ cell }: { cell: { getValue: () => string[] } }) => (
        <ul>
          {cell.getValue().map((extra, index) => (
            <li key={index}>{extra}</li>
          ))}
        </ul>
      ),
    },
    { accessorKey: "damaged_car", header: "รถเสียหาย" },
    { accessorKey: "lost_vehicle", header: "รถสูญหาย/ไฟไหม้" },
    { accessorKey: "ext_life_per_person", header: "ชีวิตบุคคลภายนอก (ต่อคน)" },
    {
      accessorKey: "outsider_life_per_time",
      header: "ชีวิตบุคคลภายนอก (ต่อครั้ง)",
    },
    { accessorKey: "third_party_property", header: "ทรัพย์สินบุคคลภายนอก" },
    {
      accessorKey: "deductible_property_damage",
      header: "ค่าเสียหายส่วนแรก (กรณีทรัพย์สิน)",
    },
    { accessorKey: "personal_accident", header: "อุบัติเหตุส่วนบุคคล" },
    {
      accessorKey: "medical_expenses_per_person",
      header: "ค่ารักษาพยาบาล (ต่อคน)",
    },
    { accessorKey: "driver_bail", header: "ประกันตัวผู้ขับขี่" },

    {
      accessorKey: "actions",
      header: "แก้ไข",
      Cell: ({ row }: { row: { original: any } }) => (
        <div>
          <Update_InsurancePlans planId={row.original.plan_id} />
        </div>
      ),
    },
    {
      accessorKey: "ปุ่ม",
      header: "ปุ่ม",
      Cell: ({ row }: { row: { original: { plan_id: string } } }) => {
        const planId = row.original.plan_id;
  
        return (
          <Link href={`/admin/manage-insurance-plans/car-matching/${planId}`}>
          <button  className="px-3 py-1 bg-[#7322d0] hover:bg-[#531995] text-sm h-10 mt-2 rounded-full text-white">
            จับคู่รถยนต์
          </button>
        </Link>
        
        );
      },
    },
  ];

  return (
    <ThemeProvider theme={theme}>
    <div>
      <h1 className="text-black text-xl text-center mb-3">
        ข้อมูลแผนประกันภัย
      </h1>
      {!isFiltered && (
        <p className="text-red-500 text-xs text-center">
          ** โปรดเลือกข้อมูลแผนประกันภัย **
        </p>
      )}
      <hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded" />

      <div
        className={`mb-4 flex space-x-4 ${
          isFiltered ? "justify-end" : "justify-center"
        }`}
      >
        {/* เลือกบริษัทประกันภัย */}
        <FormControl variant="standard" sx={{ maxWidth: '180px', width: '100%' }}>
          <InputLabel>เลือกบริษัทประกันภัย</InputLabel>
          <Select
            value={selectedCompany}
            onChange={(e) => setSelectedCompany(e.target.value)}
          >
            <MenuItem value="">ทั้งหมด</MenuItem>
            {companies.map((company, index) => (
              <MenuItem key={index} value={company.InsuranceCompanyName}>
                {company.InsuranceCompanyName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* เลือกระดับประกันภัย */}
        <FormControl variant="standard" sx={{ maxWidth: '180px', width: '100%' }}>
          <InputLabel>เลือกระดับประกันภัย</InputLabel>
          <Select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
          >
            <MenuItem value="">ทั้งหมด</MenuItem>
            <MenuItem value="1">ระดับ 1</MenuItem>
            <MenuItem value="2">ระดับ 2</MenuItem>
            <MenuItem value="3">ระดับ 3</MenuItem>
          </Select>
        </FormControl>

        <button
          onClick={filterData}
          className="px-3 py-1 bg-[#0f3654] text-white text-sm h-10 mt-2 rounded-full"
        >
          กรองข้อมูล
        </button>
        <button
          onClick={resetFilters}
          className="px-3 py-1 bg-gray-500 text-white rounded-full ml-2 text-sm h-10 mt-2"
        >
          รีเซ็ตการกรอง
        </button>
        {isFiltered && <Add_InsurancePlans />}
      </div>

      {isFiltered && (
        <MaterialReactTable
          columns={columns}
          data={filteredData}
          enableColumnResizing
          enableSorting
          enablePagination
        />
      )}
    </div>
    </ThemeProvider>
  );
}
