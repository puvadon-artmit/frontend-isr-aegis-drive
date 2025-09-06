"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import * as XLSX from "xlsx";
import SearchIcon from "@mui/icons-material/Search";
import { MaterialReactTable } from "material-react-table";
import Image from "next/image";
import Swal from 'sweetalert2';
import Excel from "../../../image/admain/excel.png"

export default function Content() {
  const [brands, setBrands] = useState<any[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [years, setYears] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [filteredData, setFilteredData] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const resetFilters = () => {
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedYear("");
    setFilteredData([]);
    setHasSearched(false);
  };

  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}brand-car/get-type-car?type-car=van`)
      .then((response) => {
        setBrands(response.data || []);
      })
      .catch((error) => console.error("Error fetching brands:", error));
  }, []);

  useEffect(() => {
    if (selectedBrand) {
      axios
        .get(
          `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car?brand=${selectedBrand}&car_type=van`
        )
        .then((response) => {
          const data = response.data || [];
          const uniqueModels = data
            .map((item: any) => item.model)
            .filter(
              (model: string, index: number, self: string[]) =>
                self.indexOf(model) === index
            );

          const uniqueYears = data
            .map((item: any) => item.year)
            .filter(
              (year: string, index: number, self: string[]) =>
                self.indexOf(year) === index
            );

          setModels(uniqueModels);
          setYears(uniqueYears);
        })
        .catch((error) =>
          console.error("Error fetching models and years:", error)
        );
    } else {
      setModels([]);
      setYears([]);
    }
  }, [selectedBrand]);

  const handleFilter = () => {
    const queryParams = new URLSearchParams();
    if (selectedBrand) queryParams.append("brand", selectedBrand);
    if (selectedModel) queryParams.append("model", selectedModel);
    if (selectedYear) queryParams.append("year", selectedYear);

    axios
      .get(
        `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car?${queryParams}&car_type=van`
      )
      .then((response) => {
        setFilteredData(response.data || []);
        setHasSearched(true);
      })
      .catch((error) => console.error("Error fetching filtered data:", error));
  };

  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Filtered Data");
    XLSX.writeFile(wb, "filtered_data.xlsx");
  };

  const columns = [
    { accessorKey: "brand", header: "Brand" },
    { accessorKey: "model", header: "Model" },
    { accessorKey: "sub_model", header: "sub_model" },
    { accessorKey: "year", header: "Year" },
  ];

  return (
    <Box>
          <h1 className='text-black text-xl text-center mb-3'>ข้อมูลรถตู้</h1>
      {!hasSearched  && (
              <p className='text-red-500 text-xs text-center'>** โปรดเลือกข้อมูลรถตู้ **</p>
      )}
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded"/>  

      <div className="flex justify-center">
        <Box
          display="flex"
          flexDirection="row"
          gap={2}
          mb={2}
          width={900}
          flexWrap="wrap"
        >
          <FormControl variant="standard" className="flex-1 min-w-[200px]">
            <InputLabel>Brand</InputLabel>
            <Select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
            >
              <MenuItem value="">All Brands</MenuItem>
              {brands.map((brand) => (
                <MenuItem key={brand.BrandName} value={brand.BrandName}>
                  {brand.BrandName}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl
            variant="standard"
            className="flex-1 min-w-[200px]"
            disabled={!selectedBrand}
          >
            <InputLabel>Model</InputLabel>
            <Select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
            >
              <MenuItem value="">All Models</MenuItem>
              {models.map((model) => (
                <MenuItem key={model} value={model}>
                  {model}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl
            variant="standard"
            className="flex-1 min-w-[200px]"
            disabled={!selectedModel}
          >
            <InputLabel>Year</InputLabel>
            <Select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <MenuItem value="">All Years</MenuItem>
              {years
                .sort((a, b) => parseInt(b) - parseInt(a))
                .map((year) => (
                  <MenuItem key={year} value={year}>
                    {year}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>

          <button
            onClick={handleFilter}
            type="button"
            className="ml-2 flex items-center text-white bg-[#0f3654] hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-6 py-3 text-center"
          >
            กรองข้อมูล
          </button>

          <button
            onClick={resetFilters}
            type="button"
            className=" flex items-center text-white bg-gray-500 hover:bg-gray-800 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-6 py-3 text-center"
          >
            ล้างค่า
          </button>
        </Box>
      </div>

      <Box mt={4}>
        <Box mt={4} display="flex" justifyContent="center">
          <Box width="100%" maxWidth="1200px">
            {/* Custom header row for the export button */}
            <Box display="flex" justifyContent="flex-end" mb={2}>
            {hasSearched && filteredData.length > 0 && (

              <button
              type="button"
              onClick={exportToExcel}
              disabled={filteredData.length === 0}
              className="flex items-center text-gray-50 bg-[#258834] border border-gray-300 focus:outline-none hover:bg-green-800 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2"
              >
                   <Image
                    src={Excel}
                    alt="โปรไฟล์"
                    width={50}
                    height={50}
                    className="rounded-lg mr-2 h-6 w-6"
                  />
              export excel
              </button>
              
              )}
            </Box>
            {hasSearched && filteredData.length > 0 && (
              <MaterialReactTable
                columns={columns}
                data={filteredData}
                enableSorting
                enablePagination
              />
            )}
          
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
