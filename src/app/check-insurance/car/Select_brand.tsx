"use client";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import Image from "next/image";
import { Container, Grid, Paper, CircularProgress } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { motion } from "framer-motion";
import Select_province from "./Select_province";
import SelectBirthday from "./Select_birthday";
import provinces from "../../data/Country/country_thai.json";
import Link from "next/link";
import SelectDateInsurance from "./Selete_Dateinsurance";
import { LinearProgress, Box } from "@mui/material";
import "../../css/blink-animation.css";

const SelectBrand: React.FC<SelectBrandProps> = ({ brands, insurance }) => {
  const [setBrands] = React.useState<Brand[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [selectedBrand, setSelectedBrand] = React.useState<string>("");
  const [models, setModels] = React.useState<string[]>([]);
  const [selectedModel, setSelectedModel] = React.useState<string>("");
  const [subModels, setSubModels] = React.useState<string[]>([]);
  const [selectedSubModel, setSelectedSubModel] = React.useState<string>("");
  const [years, setYears] = React.useState<number[]>([]);
  const [selectedYear, setSelectedYear] = React.useState<number | null>(null);
  const [selectedCompany, setSelectedCompany] =
    useState<InsuranceCompany | null>(null);
  const [isOpenCompany, setisOpenCompany] = useState(false);
  const [isOpenModel, setIsOpenModel] = useState(false);
  const [isOpenYear, setIsOpenYear] = useState(false);
  const [isOpenSubModel, setIsOpenSubModel] = useState(false);
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null); // สร้าง ref สำหรับ dropdown

  const [selectedProvince, setSelectedProvince] = useState<string | "">("");
  const [isOpenProvince, setIsOpenProvince] = useState(false);

  const currentYearbirthday = new Date().getFullYear();
  const minYear = currentYearbirthday - 100 + 543; // ปีต่ำสุด (พ.ศ.)
  const maxYear = currentYearbirthday - 20 + 543; // ปีสูงสุด (พ.ศ. 18 ปี)

  const [selectedYearbirthday, setSelectedYearbirthday] = React.useState<
    number | null
  >(null);
  const [isOpenYearbirthday, setisOpenYearbirthday] = React.useState(false);
  const [yearOptions, setYearOptions] = React.useState<number[]>([]);

  // สร้างตัวเลือกปี
  React.useEffect(() => {
    const options: number[] = [];
    for (let i = maxYear; i >= minYear; i--) {
      options.push(i);
    }
    setYearOptions(options);
  }, [minYear, maxYear]);

  // จัดการการเปลี่ยนแปลงปี
  const handleYearbirthdayChange = (year: number) => {
    setSelectedYearbirthday(year);
    setisOpenYearbirthday(false);
  };

  // จัดการการคลิกภายนอก Dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setisOpenYearbirthday(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  // Handle province change
  const handleProvinceChange = (province: string) => {
    setSelectedProvince(province);

    setTimeout(() => {
      const targetElement = document.getElementById("province-section");
      if (targetElement) {
        const yOffset = -200;
        const y =
          targetElement.getBoundingClientRect().top + window.scrollY + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 400);

    setIsOpenProvince(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpenProvince(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setLoading(false);
  }, [brands]);

  const handleImageClick = async (brandName: string) => {
    setSelectedBrand(brandName);

    // รีเซ็ตค่าต่างๆ เมื่อเลือกแบรนด์ใหม่
    setSelectedModel("");
    setModels([]);
    setSubModels([]);
    setYears([]);
    setSelectedYear(null);
    setSelectedSubModel("");
    setSelectedProvince("");
    setSelectedCompany(null);
    setSelectedYearbirthday(null);
  

    setTimeout(() => {
      const targetElement = document.getElementById("details-section");
      if (targetElement) {
        const yOffset = -200;
        const y =
          targetElement.getBoundingClientRect().top + window.scrollY + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 400);

    try {
      const response = await axios.get<Car[]>(
        `/api/fetchCarInsurance?brand=${brandName}&car_type=car`
      );
      const uniqueModels = Array.from(
        new Set(response.data.map((car) => car.model))
      );
      setModels(uniqueModels);

      const uniqueYears = Array.from(
        new Set(response.data.map((car) => car.year))
      );
      setYears(uniqueYears);
    } catch (error) {
      console.error("Error fetching models:", error);
    }
  };

  const handleModelChange = async (model: string) => {
    setSelectedModel(model);
    setSubModels([]);
    setYears([]);
    setSelectedYear(null);
    setSelectedSubModel("");

    try {
      const response = await axios.get<Car[]>(
        `/api/fetchCarInsurance?brand=${selectedBrand}&model=${model}&car_type=car`
      );
      const uniqueYears = Array.from(
        new Set(response.data.map((car) => car.year))
      );
      setYears(uniqueYears);

      if (uniqueYears.length > 0) {
        const uniqueSubModels = Array.from(
          new Set(response.data.map((car) => car.sub_model))
        );
        setSubModels(uniqueSubModels);
      }
    } catch (error) {
      console.error("Error fetching years and submodels:", error);
    }
  };

  const handleYearChange = (year: number) => {
    setSelectedYear(year);
    setSelectedSubModel("");

    if (selectedModel) {
      axios
        .get<Car[]>(
          `/api/fetchCarInsurance?brand=${selectedBrand}&model=${selectedModel}&year=${year}&car_type=car`
        )
        .then((response) => {
          const uniqueSubModels = Array.from(
            new Set(response.data.map((car) => car.sub_model))
          );
          setSubModels(uniqueSubModels);
        })
        .catch((error) => {
          console.error("Error fetching submodels:", error);
        });
    }
  };

  const handleSubModelChange = (subModel: string) => {
    setTimeout(() => {
      const targetElement = document.getElementById("submodel-section");
      if (targetElement) {
        const yOffset = -200;
        const y =
          targetElement.getBoundingClientRect().top + window.scrollY + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 400);
    setSelectedSubModel(subModel);
  };

  const handleCompanySelect = (company: InsuranceCompany) => {
    setSelectedCompany(company);
    setTimeout(() => {
      const targetElement = document.getElementById("company-section");
      if (targetElement) {
        const yOffset = -200;
        const y =
          targetElement.getBoundingClientRect().top + window.scrollY + yOffset;

        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 400);
    setisOpenCompany(false);
  };

  const Dropdown = ({
    label,
    selectedValue,
    options,
    onSelect,
    isOpen,
    setIsOpen,
    renderOption,
  }: {
    label: string;
    selectedValue: string | null;
    options: string[]; // รักษาให้เป็น string[]
    onSelect: (value: string) => void; // รักษาให้เป็น string
    isOpen: boolean;
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    renderOption: (option: string) => JSX.Element; // รักษาให้เป็น string
  }) => (
    <div className="relative mt-4 w-full">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="shadow appearance-none border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white py-2 px-3 text-gray-700 leading-tight cursor-pointer flex justify-between items-center h-12"
      >
        <span>
          {selectedValue ? (
            <span className="text-black">{selectedValue}</span>
          ) : (
            <span className="text-gray-400">{label}</span>
          )}
        </span>
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
        </motion.div>
      </div>

      {isOpen && (
        <div className="absolute z-10 mt-1 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-y-auto">
          {" "}
          {options.map((option) => (
            <div
              key={option}
              onClick={() => {
                onSelect(option);
                setIsOpen(false);
              }}
              className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
            >
              {renderOption(option)}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <CircularProgress />
      </div>
    );
  }

  const handleCheckInsurance = () => {
    const carInfo = [
      selectedBrand,
      selectedModel,
      selectedYear,
      selectedSubModel,
    ];

    const data = {
      carInfo: carInfo,
      timestamp: new Date().getTime(),
    };

    localStorage.setItem("carData", JSON.stringify(data));
    console.log("ข้อมูลรถยนต์ถูกบันทึกใน localStorage:", data);
  };

  const totalSteps = 7;

  const completedSteps = [
    selectedBrand,
    selectedModel,
    selectedYear,
    selectedSubModel,
    selectedCompany,
    selectedProvince,
    selectedYearbirthday,
  ].filter(Boolean).length;
  const progressPercentage = (completedSteps / totalSteps) * 100;

  return (
    <div className="max-w-5xl mx-auto w-full p-4">
      <div className="bg-white p-4 rounded-lg shadow-md flex flex-col items-center">
        <h5 className="text-center text-2xl font-semibold mb-8 text-black">
          เลือกยี่ห้อรถยนต์ของคุณ
        </h5>

        <Container
          sx={{
            maxWidth: "100%",
            width: { xs: "90%", sm: "62%", md: "60%", lg: "52%" },
            margin: "0 auto",
          }}
        >
          <Grid container spacing={2}>
            {brands.slice(0, Math.min(brands.length, 8)).map((brand) => (
              <Grid item xs={4} sm={4} md={3} key={brand.BrandName}>
                <Paper
                  onClick={() => handleImageClick(brand.BrandName)}
                  elevation={3}
                  className="flex justify-center items-center cursor-pointer p-2"
                >
                  <Image
                    src={brand.BrandImage}
                    alt={brand.BrandName}
                    width={80}
                    height={80}
                    objectFit="contain"
                  />
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {brands.length > 0 && (
          <div className="mt-4">
            <Dropdown
              label="เลือกยี่ห้อรถยนต์อื่นๆ"
              selectedValue={selectedBrand}
              options={brands.map((brand) => brand.BrandName)}
              onSelect={(value) => handleImageClick(value)}
              isOpen={isOpenDropdown}
              setIsOpen={setIsOpenDropdown}
              renderOption={(brandName) => (
                <span className="text-black">{brandName}</span>
              )}
            />
          </div>
        )}

        <div
          id="details-section"
          className="flex flex-col justify-center items-center mt-4"
        >
          {selectedBrand ? (
            <>
              <Box className="fixed top-0 left-0 w-full bg-white bg-opacity-45 z-50 mt-[55px] sm:mt-[78px] md:mt-[55px] xl:mt-[78px] shadow-lg">
                <div className="w-full max-w-md mx-auto p-2">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                  >
                    <LinearProgress
                      variant="determinate"
                      value={progressPercentage}
                      className="bg-gray-200"
                      classes={{
                        bar: "bg-gradient-to-r from-[#022f8f] to-blue-800",
                      }}
                    />
                  </motion.div>
                  <p
                    className={`text-center mt-2 text-sm ${
                      progressPercentage === 100
                        ? "text-green-600 font-bold blink-animation"
                        : "text-gray-700"
                    }`}
                  >
                    {progressPercentage === 100
                      ? "เช็คเบี้ยประกันได้เลย"
                      : `${progressPercentage.toFixed(0)}%`}
                  </p>
                </div>
              </Box>

              <div className="p-4 text-center">
                {/* <h1 className="mt-2 text-black text-lg font-semibold">
                คุณเลือก: {selectedBrand}
              </h1> */}

                <h1 className="mt-2 text-black text-lg font-semibold">
                  รายละเอียดรถยนต์ของคุณ
                </h1>

                {/* Dropdown สำหรับโมเดล */}
                <Dropdown
                  label="เลือกโมเดล"
                  selectedValue={selectedModel}
                  options={models}
                  onSelect={handleModelChange}
                  isOpen={isOpenModel}
                  setIsOpen={setIsOpenModel}
                  renderOption={(model) => (
                    <span className="text-black">{model}</span>
                  )}
                />

                {selectedModel && (
                  <>
                    {/* Dropdown สำหรับปี */}
                    <Dropdown
                      label="เลือกปี"
                      selectedValue={
                        selectedYear ? selectedYear.toString() : null
                      }
                      options={years.sort((a, b) => b - a).map(String)} // เรียงปีจากมากไปน้อยก่อนแปลงเป็น string
                      onSelect={(year) => handleYearChange(parseInt(year, 10))}
                      isOpen={isOpenYear}
                      setIsOpen={setIsOpenYear}
                      renderOption={(year) => (
                        <span className="text-black">{year}</span>
                      )}
                    />

                    {selectedYear && (
                      // Dropdown สำหรับซับโมเดล
                      <Dropdown
                        label="เลือกซับโมเดล"
                        selectedValue={selectedSubModel}
                        options={subModels}
                        onSelect={handleSubModelChange}
                        isOpen={isOpenSubModel}
                        setIsOpen={setIsOpenSubModel}
                        renderOption={(subModel) => (
                          <span className="text-black">{subModel}</span>
                        )}
                      />
                    )}
                  </>
                )}
              </div>
            </>
          ) : (
            <div></div>
          )}

          <div
            id="submodel-section"
            className="flex flex-col justify-center items-center mt-4 mb-4"
          >
            {selectedSubModel ? (
              <h1 className="mt-2 text-black text-lg font-semibold">
                บริษัทประกันรถยนต์ที่ใช้อยู่
              </h1>
            ) : (
              ""
            )}

            {selectedSubModel ? (
              <Dropdown
                label="เลือกบริษัทประกันภัย"
                selectedValue={
                  selectedCompany ? selectedCompany.InsuranceCompanyName : null
                }
                options={insurance.map(
                  (company) => company.InsuranceCompanyName
                )}
                onSelect={(value) => {
                  const company = insurance.find(
                    (comp) => comp.InsuranceCompanyName === value
                  );
                  if (company) handleCompanySelect(company);
                }}
                isOpen={isOpenCompany}
                setIsOpen={setisOpenCompany}
                renderOption={(companyName) => {
                  const company = insurance.find(
                    (comp) => comp.InsuranceCompanyName === companyName
                  );
                  return (
                    <>
                      {company && (
                        <Image
                          src={company.InsuranceCompanyImage}
                          alt={company.InsuranceCompanyName}
                          width={30}
                          height={30}
                          objectFit="contain"
                          className="mr-2"
                        />
                      )}
                      <span className="text-black">{companyName}</span>
                    </>
                  );
                }}
              />
            ) : (
              <div className="text-red-600"></div>
            )}
          </div>
        </div>

        {selectedCompany ? (
          <SelectDateInsurance />
        ) : (
          <div className="text-red-600"></div>
        )}

        <div ref={dropdownRef}>
          {selectedCompany ? (
            <>
              <h1 className="text-center mt-6 text-black">เลือกจังหวัด</h1>
              <div className="relative mt-4">
                <div
                  onClick={() => setIsOpenProvince(!isOpenProvince)}
                  className="shadow border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white text-gray-700 cursor-pointer flex justify-between items-center"
                >
                  <span>{selectedProvince || "เลือกจังหวัด"}</span>
                  <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: isOpenProvince ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
                  </motion.div>
                </div>

                {isOpenProvince && (
                  <div className="absolute z-10 mt-1 w-full text-black bg-white border border-gray-300 rounded-md shadow-lg overflow-y-auto max-h-60">
                    {provinces.map((province) => (
                      <div
                        key={province.value}
                        onClick={() => handleProvinceChange(province.value)}
                        className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {province.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-red-600"></div>
          )}
        </div>

        <div>
          {selectedProvince ? (
            <Container>
              {/* Dropdown สำหรับเลือกปี */}
              <div className="relative mt-8" ref={dropdownRef}>
                <div
                  onClick={() => setisOpenYearbirthday(!isOpenYearbirthday)}
                  className="shadow border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white text-gray-700 cursor-pointer flex justify-between items-center"
                >
                  <span>
                    {selectedYearbirthday
                      ? selectedYearbirthday
                      : "เลือกปีเกิดของคุณ"}
                  </span>
                  <motion.div
                    initial={{ rotate: 0 }}
                    animate={{ rotate: isOpenYearbirthday ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
                  </motion.div>
                </div>

                {isOpenYearbirthday && (
                  <div className="absolute z-10 mt-1 w-full bg-white border text-black border-gray-300 rounded-md shadow-lg max-h-48 overflow-y-auto">
                    {yearOptions.map((year) => (
                      <div
                        key={year}
                        onClick={() => handleYearbirthdayChange(year)}
                        className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                      >
                        {year}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* <p>
                ปีเกิด:{" "}
                {selectedYearbirthday
                  ? selectedYearbirthday
                  : "ยังไม่ได้เลือกปี"}
              </p> */}
            </Container>
          ) : (
            <div className="text-red-600"></div>
          )}
        </div>

        {selectedYearbirthday ? (
          <Link href="/plan_insurance">
            <button
              className="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:outline-none focus:ring-4 focus:ring-blue-300 shadow-lg shadow-blue-500/50 hover:shadow-xl hover:shadow-blue-600/50 font-medium rounded-xl text-base px-8 py-4 text-center mb-6 transition-all duration-300 mt-8"
              onClick={() => {
                localStorage.removeItem("selectedPlans");
                handleCheckInsurance();
              }}
            >
              เช็คเบี้ยประกัน
            </button>
          </Link>
        ) : (
          <div className="text-red-600"></div>
        )}
      </div>
    </div>
  );
};

export default SelectBrand;
