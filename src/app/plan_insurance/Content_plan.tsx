"use client";
import React, { useState, useEffect } from "react";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { Checkbox, FormControlLabel, Collapse, Button } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import EditIcon from "@mui/icons-material/Edit";
import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";
import Modal_plan from "./Modal_plan";
import Image from "next/image";
import thanachad from "../image/insurance/thanachart.svg";
import axios from "axios";
import Link from "next/link";
import CompareInsurance from "../components/Compare_insurance";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { motion, AnimatePresence } from "framer-motion";
import Filter from "../image/plan/filter.png";
import Loading from "./Loading";
import Card_Alert from "./Card_Alert";

type RepairsType = {
  garage_repair: boolean;
  repair_center: boolean;
};

interface Level {
  value: number;
  label: string;
}

export default function Content_plan() {
  const [openExtras, setOpenExtras] = useState(true);
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [openRepairs, setOpenRepairs] = useState(true);
  const [openCompanies, setOpenCompanies] = useState(true);
  const [carDetails, setCarDetails] = useState("");
  const [insurancePlans, setInsurancePlans] = useState<InsurancePlan[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedPlans, setSelectedPlans] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const levels = [
    { value: 1, label: "ประกันชั้น 1" },
    { value: 2, label: "ประกันชั้น 2" },
    { value: 4, label: "ประกันชั้น 2 +" },
    { value: 3, label: "ประกันชั้น 3" },
    { value: 5, label: "ประกันชั้น 3 +" },
  ];

  const toggleDropdown = () => setIsOpen(!isOpen);
  const selectLevel = (level: number) => {
    setSelectedLevel(level);
    setIsOpen(false);
  };

  useEffect(() => {
    const storedPlans = localStorage.getItem("selectedPlans");
    if (storedPlans) {
      setSelectedPlans(JSON.parse(storedPlans));
    }
  }, []);

  const handleCompareChange = (planId: string) => {
    setSelectedPlans((prevSelected) => {
      if (prevSelected.includes(planId)) {
        const newSelected = prevSelected.filter((id) => id !== planId);
        localStorage.setItem("selectedPlans", JSON.stringify(newSelected));
        return newSelected;
      } else {
        if (prevSelected.length < 4) {
          const newSelected = [...prevSelected, planId];
          localStorage.setItem("selectedPlans", JSON.stringify(newSelected));
          return newSelected;
        } else {
          return prevSelected;
        }
      }
    });
  };

  const [checkedItems, setCheckedItems] = useState({
    car: false,
    health: false,
    life: false,
  });

  const [repairs, setRepairs] = useState<RepairsType>({
    garage_repair: false,
    repair_center: false,
  });

  const [checkedCompanies, setCheckedCompanies] = useState<
    Record<string, boolean>
  >({
    ธนชาตประกันภัย: false,
    กรุงเทพประกันภัย: false,
    กรุงไทยพานิชประกันภัย: false,
    คุ้มภัยโตเกียวมารีนประกันภัย: false,
    ทิพยประกันภัย: false,
    ประกันภัยไทยวิวัฒน์: false,
  });

  const [checkedExtras, setCheckedExtras] = useState<Record<string, boolean>>({
    ช่วยเหลือฉุกเฉิน: false,
    ภัยธรรมชาติ: false,
    ภัยน้ำท่วม: false,
  });

  useEffect(() => {
    const fetchInsurancePlans = async () => {
      try {
        const carInfoString = localStorage.getItem("carData");
        const carInfo = carInfoString ? JSON.parse(carInfoString) : null;

        if (carInfo && carInfo.carInfo) {
          const [brand, model, year, subModel] = carInfo.carInfo;

          const response = await axios.get(
            `/api/fetchInsurancePlans?model=${model}&sub_model=${subModel}&year=${year}`
          );
          setInsurancePlans(response.data);
        } else {
          console.warn("No car information found in localStorage");
        }
      } catch (error) {
        console.error("Error fetching insurance plans:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchInsurancePlans();
  }, []);

  const handleRepairsChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setRepairs((prevRepairs) => ({
      ...prevRepairs,
      [name]: checked,
    }));
  };

  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setCheckedItems((prevItems) => ({
      ...prevItems,
      [name]: checked,
    }));
  };

  const handleCompanyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setCheckedCompanies((prevCompanies) => ({
      ...prevCompanies,
      [name]: checked,
    }));
  };

  const handleExtraChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = event.target;
    setCheckedExtras((prevExtras) => ({
      ...prevExtras,
      [name]: checked,
    }));
  };

  const handleLevelChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedLevel(Number(event.target.value));
  };

  const resetFilters = () => {
    setCheckedItems({
      car: false,
      health: false,
      life: false,
    });
    setRepairs({
      garage_repair: false,
      repair_center: false,
    });
    setCheckedCompanies({
      ธนชาตประกันภัย: false,
      "Company B": false,
      "Company C": false,
    });
    setCheckedExtras({
      ช่วยเหลือฉุกเฉิน: false,
      ภัยธรรมชาติ: false,
      ภัยน้ำท่วม: false,
    });
    setSortOrder("asc");
  };

  const filteredPlans = (insurancePlans || [])
    .filter((plan) => plan.level === selectedLevel)
    .filter((plan) => {
      if (!repairs.garage_repair && !repairs.repair_center) return true;
      return plan.repair !== undefined && repairs.hasOwnProperty(plan.repair)
        ? repairs[plan.repair as keyof RepairsType]
        : false;
    })
    .filter((plan) => {
      const companyFilterActive = Object.values(checkedCompanies).some(Boolean);
      if (!companyFilterActive) return true;
      return checkedCompanies[plan.company];
    })
    .filter((plan) => {
      const extrasFilterActive = Object.values(checkedExtras).some(Boolean);
      if (!extrasFilterActive) return true;
      return plan.extras.some((extra) => checkedExtras[extra]);
    })
    .sort((a, b) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

  useEffect(() => {
    const carInfoString = localStorage.getItem("carData");
    const carInfo = carInfoString ? JSON.parse(carInfoString) : null;

    console.log("carInfoString:", carInfoString);
    console.log("carInfo:", carInfo);

    if (carInfo && carInfo.carInfo.length > 0) {
      const brand = carInfo.carInfo[0];
      const model = carInfo.carInfo[3];
      setCarDetails(`${brand}, ${model}`);
    }
  }, []);

  return (
    <div>
      <div className="flex flex-col md:flex-row max-w-7xl mx-auto p-4 bg-gray-50 space-y-4 md:space-y-0 md:space-x-4 rounded-lg">
        {/* Filter Button */}

        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="px-4 py-2 rounded-md bg-[#02345d] text-white flex items-center justify-center md:hidden"
        >
          {isFilterOpen ? "ซ่อนตัวกรอง" : "แสดงตัวกรอง"}
          <Image
            src={Filter}
            width={22}
            height={20}
            alt="ไอคอนค้นหา"
            className="ml-2 rounded-md"
          />
        </button>

        {/* Filter Section */}
        <div
          className={`w-full md:w-2/5 p-6 bg-white shadow-lg rounded-lg border border-gray-200 ${
            isFilterOpen ? "" : "hidden md:block"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between mt-4 bg-white p-6 text-black rounded-lg shadow-lg border border-gray-200">
            <h2 className="lg:text-sm font-bold sm:w-auto text-sky-600">
              {carDetails}
            </h2>
            <Link href="/check-insurance">
              <div className="flex items-center ml-auto mt-2 sm:mt-0">
                <EditIcon
                  className="text-[#02345d]  sm:ml-4"
                  onClick={resetFilters}
                />
                <h2 className="text-base ml-2 text-[#02345d] hidden sm:block">
                  เปลี่ยน
                </h2>
              </div>
            </Link>
          </div>

          <div className="flex flex-wrap items-center mt-4 bg-white p-6 text-black rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-xl font-bold text-gray-800">ตัวกรอง</h2>

            <div className="flex items-center ml-auto mt-2 sm:mt-0">
              <RestartAltIcon
                className="text-black ml-4 sm:ml-20"
                onClick={resetFilters}
              />
              <h2 className="text-base ml-2 text-gray-800">ล้างค่า</h2>
            </div>
          </div>

          {/* Filter Price Section */}
          <div className="flex flex-col items-start mt-6">
            <h3 className="text-xl font-semibold mb-2 text-black">
              เรียงตามราคา
            </h3>
            <div className="flex flex-wrap space-x-2">
              <button
                className={`md:px-2 lg:px-4 sm:py-2  w-32 text-base lg:text-sm rounded-md text-white ${
                  sortOrder === "asc" ? "bg-[#02345d]" : "bg-gray-400"
                }`}
                onClick={() => setSortOrder("asc")}
              >
                ราคาต่ำไปสูง
              </button>
              <button
                className={`md:px-2 lg:px-4 sm:py-2 py-2 w-32 text-base rounded-md text-white ${
                  sortOrder === "desc" ? "bg-[#02345d]" : "bg-gray-400"
                }`}
                onClick={() => setSortOrder("desc")}
              >
                ราคาสูงไปต่ำ
              </button>
            </div>
          </div>

          {/* ซ่อมอู่ */}
          <div
            className="flex items-center cursor-pointer mt-4"
            onClick={() => setOpenRepairs((prev) => !prev)}
          >
            <h2 className="text-xl font-bold mt-4 text-gray-800">การซ่อม</h2>
            <div className="mt-4 ml-2">
              {openRepairs ? (
                <KeyboardArrowUpIcon className="text-black" />
              ) : (
                <KeyboardArrowDownIcon className="text-black" />
              )}
            </div>
          </div>
          <Collapse in={openRepairs}>
            <ul className="text-black">
              <li>
                <Checkbox
                  name="garage_repair"
                  checked={repairs.garage_repair}
                  onChange={handleRepairsChange}
                />
                <span className="font-semibold">ซ่อมอู่</span>
              </li>
              <li>
                <Checkbox
                  name="repair_center"
                  checked={repairs.repair_center}
                  onChange={handleRepairsChange}
                />

                <span className="font-semibold">ซ่อมศูนย์</span>
              </li>
            </ul>
          </Collapse>

          {/* บริการเสริม */}
          <div>
            <div
              className="flex items-center cursor-pointer"
              onClick={() => setOpenExtras((prev) => !prev)}
            >
              <h2 className="text-xl font-bold mt-4 text-gray-800">
                บริการเสริม
              </h2>
              <div className="mt-4 ml-2">
                {openExtras ? (
                  <KeyboardArrowUpIcon className="text-black" />
                ) : (
                  <KeyboardArrowDownIcon className="text-black" />
                )}
              </div>
            </div>

            <Collapse in={openExtras}>
              <div className="flex flex-col mb-4">
                {Object.keys(checkedExtras).map((extra) => (
                  <div key={extra} className="flex items-center mb-2">
                    <Checkbox
                      name={extra}
                      checked={checkedExtras[extra]}
                      onChange={handleExtraChange}
                      className="mr-2"
                    />
                    <span className="text-base font-semibold text-black">
                      {extra}
                    </span>
                  </div>
                ))}
              </div>
            </Collapse>
          </div>

          {/* Filter by Company Section */}
          <div className="cursor-pointer">
            <div
              className="flex items-center "
              onClick={() => setOpenCompanies((prev) => !prev)}
            >
              <h2 className="text-xl font-bold text-gray-800">
                บริษัทประกันภัย
              </h2>
              <div className="ml-2">
                {openCompanies ? (
                  <KeyboardArrowUpIcon className="text-black" />
                ) : (
                  <KeyboardArrowDownIcon className="text-black" />
                )}
              </div>
            </div>

            <Collapse in={openCompanies}>
              <ul className="text-black mt-2">
                {Object.keys(checkedCompanies).map((company) => (
                  <li key={company}>
                    <Checkbox
                      name={company}
                      checked={checkedCompanies[company]}
                      onChange={handleCompanyChange}
                    />

                    <span className="font-semibold">{company}</span>
                  </li>
                ))}
              </ul>
            </Collapse>
          </div>
        </div>

        {/* Products Section Mobile */}
        <div className="relative mb-2 md:hidden">
          <label
            htmlFor="insurance-level"
            className="block mb-2 text-sm font-medium text-gray-700"
          >
            เลือกระดับประกัน
          </label>
          <div
            onClick={toggleDropdown}
            className="cursor-pointer w-full p-2 border border-gray-300 text-black rounded-md text-left flex items-center justify-between"
          >
            <span>
              {levels.find((level) => level.value === selectedLevel)?.label}
            </span>
            <motion.div
              className={`transform transition-transform duration-300 ${
                isOpen ? "rotate-180" : "rotate-0"
              }`}
            >
              <ExpandMoreIcon className="text-gray-500" />
            </motion.div>
          </div>
          {isOpen && (
            <ul className="absolute z-10 w-full bg-white border border-gray-300 rounded-md mt-1 text-black">
              {levels.map((level) => (
                <li
                  key={level.value}
                  onClick={() => selectLevel(level.value)}
                  className="p-2 hover:bg-gray-100 cursor-pointer"
                >
                  {level.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Products Section */}
        <div className="w-full md:w-3/4 p-4">
          <div
            className="hidden md:inline-flex rounded-md shadow-sm mb-2"
            role="group"
          >
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium ${
                selectedLevel === 1
                  ? "bg-[#02345d] text-white"
                  : "bg-white text-gray-900 border border-gray-200"
              } rounded-s-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700`}
              onClick={() => setSelectedLevel(1)}
            >
              ประกันชั้น 1
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium ${
                selectedLevel === 2
                  ? "bg-[#02345d] text-white"
                  : "bg-white text-gray-900 border-t border-b border-gray-200"
              } hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700`}
              onClick={() => setSelectedLevel(2)}
            >
              ประกันชั้น 2
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium ${
                selectedLevel === 4
                  ? "bg-[#02345d] text-white"
                  : "bg-white text-gray-900 border-t border-b border-gray-200"
              } hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700`}
              onClick={() => setSelectedLevel(4)}
            >
              ประกันชั้น 2 +
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium ${
                selectedLevel === 3
                  ? "bg-[#02345d] text-white"
                  : "bg-white text-gray-900 border-t border-b border-gray-200"
              } hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700`}
              onClick={() => setSelectedLevel(3)}
            >
              ประกันชั้น 3
            </button>
            <button
              type="button"
              className={`px-4 py-2 text-sm font-medium ${
                selectedLevel === 5
                  ? "bg-[#02345d] text-white"
                  : "bg-white text-gray-900 border border-gray-200"
              } rounded-e-lg hover:bg-gray-100 hover:text-blue-700 focus:z-10 focus:ring-2 focus:ring-blue-700 focus:text-blue-700`}
              onClick={() => setSelectedLevel(5)}
            >
              ประกันชั้น 3 +
            </button>
          </div>

          <div>
            {loading ? (
              <div className="flex justify-start">
                <Loading />
              </div>
            ) : !filteredPlans || filteredPlans.length === 0 ? (
              <Card_Alert />
            ) : null}
          </div>


          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-4">
            {filteredPlans.map((plan) => (
              <div
                key={plan.plan_id}
                className="bg-white p-6 text-black rounded-lg shadow-lg border border-gray-200"
              >
                <div className="flex flex-col md:flex-row md:gap-4">
                  {/* ส่วนที่ 1 */}
                  <div className="flex-1 mb-2 md:mb-0">
                    <div className="flex items-center space-x-2">
                      <Image
                        src={plan.insurance_company_image}
                        width={50}
                        height={50}
                        alt={plan.company}
                        className="rounded-md"
                      />
                      <p className="text-lg">{plan.company}</p>
                    </div>
                    <p className="text-lg mt-4">
                      ประกันภัยชั้น {plan.level} /{" "}
                      {plan.repair === "garage_repair" && " ซ่อมอู่"}
                      {plan.repair === "repair_center" && " ซ่อมศูนย์"}
                      {!plan.repair && " ไม่มีการซ่อม"}
                    </p>

                    <div className="bg-gray-50 p-2 rounded-lg mt-2 grid grid-cols-2 gap-2">
                      <p>ทุนประกัน</p> <p>{plan.fund.toLocaleString()} บาท</p>
                      <p>ค่าเสียหายส่วนแรก</p>{" "}
                      <p>{plan.first_damages.toLocaleString()} บาท</p>
                    </div>

                    <Modal_plan plan_id={plan.plan_id} />
                  </div>

                  {/* ส่วนที่ 2 */}
                  <div className="flex-1 text-lg">
                    <div className="p-2 rounded-lg mt-2">
                      <div className="text-lg">
                        {Array.isArray(plan.extras) &&
                        plan.extras.length > 0 ? (
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2 lg:grid-cols-2">
                            {plan.extras.map((extra, index) => (
                              <p
                                key={index}
                                className="flex items-center text-xs justify-center h-full min-w-[150px] bg-white border border-gray-300 rounded p-2"
                              >
                                {extra}
                              </p>
                            ))}
                          </div>
                        ) : (
                          <p>ไม่มีบริการเพิ่มเติม</p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-center mt-2">
                      <p className="text-xl">
                        <span className="text-3xl">
                          {plan.price.toLocaleString()}
                        </span>{" "}
                        บาท / ปี
                      </p>
                      <p className="text-sm mt-2 mb-2 text-gray-500">
                        ผ่อนเริ่มต้น : {(plan.price / 12).toFixed(2)} บาท /
                        เดือน
                      </p>

                      {/* Checkbox สำหรับการเปรียบเทียบ */}
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedPlans.includes(plan.plan_id)}
                          onChange={() => handleCompareChange(plan.plan_id)}
                          className="mr-2"
                        />
                        เปรียบเทียบ
                      </label>

                      <Link href="/cpt-Insurance">
                        <button
                          type="button"
                          className="text-white bg-gradient-to-r from-[#02345d] to-[#022f8f] hover:from-blue-600 hover:to-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center mt-2"
                        >
                          ซื้อเลย
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CompareInsurance selectedPlans={selectedPlans} />
    </div>
  );
}
