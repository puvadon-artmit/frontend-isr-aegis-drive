"use client";
import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Image from "next/image";
import { MaterialReactTable } from "material-react-table";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import Swal from "sweetalert2";
import SelectAllIcon from "@mui/icons-material/SelectAll";
import SortIcon from '@mui/icons-material/Sort';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import CompressIcon from '@mui/icons-material/Compress';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { Kanit } from "next/font/google"; 

const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const theme = createTheme({
  typography: {
    fontFamily: kanit.style.fontFamily,
  },
});


const Content: React.FC<ContentProps> = ({ plan_id }) => {
  const [carMatchingData, setCarMatchingData] =
    useState<CarMatchingData | null>(null);
  const [showCarIds, setShowCarIds] = useState(false);
  const [carDetails, setCarDetails] = useState<any[]>([]);
  const [rowSelection, setRowSelection] = useState({});
  const [rowSelectioncancel, setRowSelectioncancel] = useState({});
  const [brands, setBrands] = useState<any[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [years, setYears] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [carMockData, setcarMockData] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [selectedCarType, setSelectedCarType] = useState("car");

  const resetFilters = () => {
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedYear("");
    setSelectedCarType("car");
    setcarMockData([]);
    setHasSearched(false);
  };

  useEffect(() => {
    axios
      .get(
        `${process.env.NEXT_PUBLIC_API_URL}brand-car/get-type-car?type-car=${selectedCarType}`
      )
      .then((response) => {
        setBrands(response.data || []);
      })
      .catch((error) => console.error("Error fetching brands:", error));
  }, [selectedCarType]);

  useEffect(() => {
    if (selectedBrand) {
      axios
        .get(
          `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car-match?brand=${selectedBrand}&car_type=${selectedCarType}`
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
  }, [selectedBrand, selectedCarType]);

  const handleFilter = () => {
    const queryParams = new URLSearchParams();
    if (selectedCarType) queryParams.append("car_type", selectedCarType);
    if (selectedBrand) queryParams.append("brand", selectedBrand);
    if (selectedModel) queryParams.append("model", selectedModel);
    if (selectedYear) queryParams.append("year", selectedYear);

    axios
      .get(
        `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car-match?${queryParams}&car_type=${selectedCarType}`
      )
      .then((response) => {
        setcarMockData(response.data || []);
        setHasSearched(true);
      })
      .catch((error) => console.error("Error fetching filtered data:", error));
  };

  const fetchData = useCallback(async () => {
    if (plan_id) {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/get-plan-and-car-by-id?plan_id=${plan_id}`
        );
        setCarMatchingData(response.data);
      } catch (error) {
        console.error("Error fetching car matching data:", error);
      }
    }
  }, [plan_id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const fetchCarDetails = async (carIds: string[]) => {
    if (!carIds || carIds.length === 0) {
      console.error("No car IDs to fetch");
      return;
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-car-by-ids`,
        { car_ids: carIds }
      );
      setCarDetails(response.data);
    } catch (error) {
      console.error("Error fetching car details:", error);
    }
  };

  useEffect(() => {
    if (showCarIds && carMatchingData) {
      const carIds = carMatchingData.car_id;
      fetchCarDetails(carIds);
    }
  }, [showCarIds, carMatchingData]);

  // const handleMatchPlan = async (car: any) => {
  //   try {
  //     const response = await axios.post(
  //       `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/match`,
  //       {
  //         car_id: car.car_id,
  //         plan_id: plan_id,
  //       }
  //     );

  //     fetchData();
  //     handleFilter()
  //     setRowSelection({});

  //     Swal.fire({
  //       icon: "success",
  //       title: "จับคู่สำเร็จ!",
  //       text: "การจับคู่รายการสำเร็จเรียบร้อย",
  //       confirmButtonText: "ตกลง",
  //     });
  //   } catch (error) {
  //     console.error("Error matching car and plan:", error);
  //     Swal.fire({
  //       icon: "error",
  //       title: "เกิดข้อผิดพลาด",
  //       text: "ไม่สามารถจับคู่ได้ กรุณาลองใหม่อีกครั้ง",
  //       confirmButtonText: "ตกลง",
  //     });
  //   }
  // };

  const handleMatchPlans = async () => {
    const selectedCars = Object.keys(rowSelection).map(
      (key) => filteredData[parseInt(key)]
    );

    if (!selectedCars || selectedCars.length === 0) {
      console.error("No cars selected or data mismatch.");
      return;
    }

    const result = await Swal.fire({
      icon: "question",
      title: "ยืนยันการจับคู่",
      text: "คุณแน่ใจที่จะจับคู่รถยนต์ที่เลือกกับแผนนี้ใช่ไหม?",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/match-bulk`,
          {
            car_ids: selectedCars.map((car) => car.car_id),
            plan_id: plan_id,
          }
        );

        setRowSelection({});
        handleFilter();
        fetchData();

        Swal.fire({
          icon: "success",
          title: "จับคู่สำเร็จ!",
          text: "การจับคู่รายการสำเร็จเรียบร้อย",
          confirmButtonText: "ตกลง",
        });
      } catch (error) {
        console.error("Error matching cars and plan:", error);
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาด",
          text: "ไม่สามารถจับคู่ได้ กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
        });
      }
    }
  };

  const handleCancelMatchPlans = async () => {
    const selectedCars = Object.keys(rowSelectioncancel).map(
      (key) => carDetails[parseInt(key)]
    );

    if (!selectedCars || selectedCars.length === 0) {
      console.error("No cars selected or data mismatch.");
      return;
    }

    const result = await Swal.fire({
      icon: "question",
      title: "ยืนยันการยกเลิกจับคู่",
      text: "คุณแน่ใจที่จะยกเลิกจับคู่รถยนต์ที่เลือกกับแผนนี้ใช่ไหม?",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/cancel-pairing`,
          {
            car_ids: selectedCars.map((car) => car.car_id),
            plan_id: plan_id,
          }
        );

        Swal.fire({
          icon: "success",
          title: "ยกเลิกจับคู่สำเร็จ!",
          text: "การยกเลิกจับคู่รายการสำเร็จเรียบร้อย",
          confirmButtonText: "ตกลง",
        });

        setRowSelectioncancel({});

        await fetchData();
        const remainingCars = carDetails.filter(
          (car) =>
            !selectedCars.some((selected) => selected.car_id === car.car_id)
        );

        if (remainingCars.length > 0) {
          const remainingCarIds = remainingCars.map((car) => car.car_id);
          await fetchCarDetails(remainingCarIds);
        } else {
          setCarDetails([]);
        }
      } catch (error) {
        console.error("Error matching cars and plan:", error);
        Swal.fire({
          icon: "error",
          title: "เกิดข้อผิดพลาด",
          text: "ไม่สามารถยกเลิกจับคู่ได้ กรุณาลองใหม่อีกครั้ง",
          confirmButtonText: "ตกลง",
        });
      }
    }
  };

  const handleSelectCancelAll = () => {
    const allSelection = carDetails.reduce((acc, _, index) => {
      acc[index] = true;
      return acc;
    }, {});
    setRowSelectioncancel(allSelection);
  };

  const handleClearCancelAll = () => {
    setRowSelectioncancel({});
  };

  const columncar = [
    // { accessorKey: "car_id", header: "Car ID" },
    { accessorKey: "brand", header: "Brand" },
    { accessorKey: "model", header: "Model" },
    { accessorKey: "sub_model", header: "Sub-Model" },
    { accessorKey: "year", header: "Year" },
    { accessorKey: "car_type", header: "Car Type" },
  ];

  const columnmatch = [
    { accessorKey: "brand", header: "Brand" },
    { accessorKey: "model", header: "Model" },
    { accessorKey: "sub_model", header: "Sub-Model" },
    { accessorKey: "year", header: "Year" },
    // { accessorKey: "car_id", header: "Car ID" },
    // {
    //   header: "Action",
    //   accessorKey: "action",
    //   Cell: ({ row }: { row: any }) => (
    //     <button
    //       className="px-4 py-2 rounded-md text-white bg-yellow-500 hover:bg-yellow-700"
    //       onClick={() => handleMatchPlan(row.original)}
    //     >
    //       จับคู่
    //     </button>
    //   ),
    // },
  ];

  useEffect(() => {
    if (carMatchingData) {
      if (
        carMatchingData &&
        Array.isArray(carMatchingData.car_id) &&
        carMatchingData.car_id.length > 0
      ) {
      } else {
        console.warn("carMatchingData.car_id is not an array or is empty");
      }
    }
  }, [carMatchingData]);

  const carIdsInColumncar =
    carMatchingData &&
    Array.isArray(carMatchingData.car_id) &&
    carMatchingData.car_id.length > 0
      ? carMatchingData.car_id
      : [];

  const filteredData = carMockData.filter(
    (car) => !carIdsInColumncar.includes(car.car_id)
  );

  const handleSelectAll = () => {
    const allSelection = filteredData.reduce((acc, _, index) => {
      acc[index] = true;
      return acc;
    }, {});
    setRowSelection(allSelection);
  };

  const handleClearAll = () => {
    setRowSelection({});
  };

  return (
    <ThemeProvider theme={theme}>
    <div className="grid grid-cols-1 gap-8 p-4 bg-gray-100 rounded-md shadow-md">
      {carMatchingData ? (
        <>
          {/* Upper Box: Insurance Information */}
          <div className="bg-white p-4 rounded-md shadow-md text-black">
          <h1 className="text-2xl text-center mb-4">จับคู่ประกันรถยนต์</h1>
          <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6" />
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-md shadow-md text-black flex flex-row gap-8 w-[600px]">
                <div className="flex flex-col items-center justify-center">
                  <Image
                    src={carMatchingData.insurance_company_image}
                    width={100}
                    height={100}
                    alt={carMatchingData.company}
                    className="h-16 w-16 mt-4 rounded-lg"
                  />
                  <h2 className="text-lg font-semibold mt-4">
                    {carMatchingData.company}
                  </h2>
                </div>
                <div className="flex flex-col justify-start">
                  <p className="mt-4">
                    {/* <strong>Plan ID:</strong> {carMatchingData.plan_id}
                  </p>
                  <p> */}
                    <strong>Price:</strong> {carMatchingData.price} บาท
                  </p>
                  <p>
                    <strong>Level:</strong> {carMatchingData.level}
                  </p>
                  <p>
                    <strong>Repair:</strong> {carMatchingData.repair}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 text-center">
            <div className="mt-4 flex justify-center">
            <button
              onClick={() => setShowCarIds(!showCarIds)}
              className="bg-[#02345d] text-white px-4 py-2 text-sm rounded-full hover:bg-gray-500 flex items-center gap-2"
            >
              {showCarIds ? (
                <>
                ซ่อนข้อมูลรถยนต์
                  <KeyboardArrowUpIcon fontSize="small" />
                </>
              ) : (
                <>
                  ดูข้อมูลรถยนต์ที่จับคู่แล้ว
                  <KeyboardArrowDownIcon fontSize="small" />
                </>
              )}
            </button>
            </div>

              {showCarIds && carDetails.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-xl font-semibold mb-2">
                    ข้อมูลรถที่จับคู่แล้ว
                  </h3>

                  <div className="mb-4 flex gap-2">
                    <button
                      className="px-3 py-3 text-sm rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md"
                      onClick={handleSelectCancelAll}
                    >
                       <SelectAllIcon fontSize="small" className="mr-1"/>
                      เลือกทั้งหมด
                    </button>
                    <button
                      className="px-3 py-3 text-sm rounded-md text-white bg-gray-500 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-md"
                      onClick={handleClearCancelAll}
                    >
                       <SortIcon fontSize="small" className="mr-1"/>
                      เคลียร์ค่า
                    </button>
                    {Object.keys(rowSelectioncancel).length > 0 && (
                      <button
                        className="px-3 py-3 text-sm rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 shadow-md"
                        onClick={handleCancelMatchPlans}
                      >
                         <RemoveCircleOutlineIcon fontSize="small" className="mr-1"/>
                        ยกเลิกการจับคู่
                      </button>
                    )}
                  </div>

                  <MaterialReactTable
                    columns={columncar}
                    data={carDetails}
                    enablePagination={true}
                    enableSorting={true}
                    enableColumnOrdering
                    enableRowSelection
                    onRowSelectionChange={setRowSelectioncancel}
                    state={{ rowSelection: rowSelectioncancel }}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Lower Box: Car Information */}
          <div className="bg-white p-4 rounded-md shadow-md text-black">
            <h1 className="text-black text-xl text-center mb-3">
              ข้อมูลรถยนต์
            </h1>
            {!hasSearched && (
              <p className="text-red-500 text-xs text-center">
                ** โปรดเลือกข้อมูลรถยนต์ **
              </p>
            )}
            <hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded" />

            <div className="flex justify-center">
              <Box
                display="flex"
                flexDirection="row"
                gap={2}
                mb={2}
                width={900}
                flexWrap="wrap"
              >
                <FormControl
                  variant="standard"
                  className="flex-1 min-w-[200px]"
                >
                  <InputLabel>ประเภทรถยนต์</InputLabel>
                  <Select
                    value={selectedCarType}
                    onChange={(e) => setSelectedCarType(e.target.value)}
                  >
                    <MenuItem value="car">รถยนต์</MenuItem>
                    <MenuItem value="ev">รถ EV</MenuItem>
                    <MenuItem value="van">รถตู้</MenuItem>
                  </Select>
                </FormControl>

                <FormControl
                  variant="standard"
                  className="flex-1 min-w-[200px]"
                >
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
              </Box>
            </div>

            <div className="flex justify-center space-x-2 mt-4">
              <button
                onClick={handleFilter}
                type="button"
                className="ml-2 flex items-center text-white bg-[#02345d] hover:bg-gray-500 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-6 py-3 text-center"
              >
                กรองข้อมูล
              </button>

              <button
                onClick={resetFilters}
                type="button"
                className=" flex items-center text-white bg-gray-500 hover:bg-[#02345d] focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-6 py-3 text-center"
              >
                ล้างค่า
              </button>
            </div>

            <Box mt={4}>
              <Box mt={4} display="flex" justifyContent="center">
                <Box width="100%" maxWidth="1200px">
                  {filteredData.length > 0 && (
                    <div className="mb-4 flex gap-2">
                      <button
                        className="px-3 py-3 text-sm rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-md"
                        onClick={handleSelectAll}
                      >
                         <SelectAllIcon fontSize="small" className="mr-1"/>
                        เลือกทั้งหมด
                      </button>
                      <button
                        className="px-3 py-3 text-sm rounded-md text-white bg-gray-500 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-500 shadow-md"
                        onClick={handleClearAll}
                      >
                         <SortIcon fontSize="small" className="mr-1"/>
                        เคลียร์ค่า
                      </button>
                      {Object.keys(rowSelection).length > 0 && (
                        <button
                          className="px-3 py-3 text-sm rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md"
                          onClick={handleMatchPlans}
                        >
                              <CompressIcon fontSize="small" className="mr-1"/>
                          จับคู่ประกันภัย
                        </button>
                      )}
                    </div>
                  )}

                  {hasSearched && filteredData.length > 0 && (
                    <MaterialReactTable
                      columns={columnmatch}
                      data={filteredData}
                      enablePagination={true}
                      enableSorting={true}
                      enableColumnOrdering
                      enableRowSelection
                      onRowSelectionChange={setRowSelection}
                      state={{ rowSelection: rowSelection }}
                    />
                  )}
                </Box>
              </Box>
            </Box>
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
    </ThemeProvider>
  );
};

export default Content;
