"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Container from "@mui/material/Container";

export default function SelectDateInsurance() {
  const currentDate = React.useMemo(() => new Date(), []);
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;
  
  const [selectedDatecar, setselectedDatecar] = React.useState<number | "">(currentDate.getDate());
  const [selectedMonth, setSelectedMonth] = React.useState<number | "">(currentMonth);
  const [selectedYearcar, setselectedYearcar] = React.useState<number | "">(currentYear);
  
  const [isOpenDropdowncar, setisOpenDropdowncar] = React.useState<{ date: boolean; month: boolean; year: boolean }>({
    date: false,
    month: false,
    year: false,
  });

  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const handleToggleDropdown = (type: 'date' | 'month' | 'year') => {
    setisOpenDropdowncar((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleDateChange = (day: number) => {
    setselectedDatecar(day);
    setisOpenDropdowncar((prev) => ({ ...prev, date: false }));
  };

  const handleMonthChange = (month: number) => {
    setSelectedMonth(month);
    const daysInSelectedMonth = getDaysInMonth(selectedYearcar || currentYear, month);
    
    // ตรวจสอบว่า selectedDatecar เป็น number หรือไม่ ก่อนเปรียบเทียบ
    if (typeof selectedDatecar === "number" && selectedDatecar > daysInSelectedMonth) {
      setselectedDatecar(daysInSelectedMonth);
    }
    
    setisOpenDropdowncar((prev) => ({ ...prev, month: false }));
  };
  
  const handleYearcarChange = (year: number) => {
    setselectedYearcar(year);
    const daysInSelectedMonth = getDaysInMonth(year, selectedMonth || currentMonth);
    
    // ตรวจสอบว่า selectedDatecar เป็น number หรือไม่ ก่อนเปรียบเทียบ
    if (typeof selectedDatecar === "number" && selectedDatecar > daysInSelectedMonth) {
      setselectedDatecar(daysInSelectedMonth);
    }
    
    setisOpenDropdowncar((prev) => ({ ...prev, year: false }));
  };
  

  const getDaysInMonth = (year: number, month: number) => new Date(year, month, 0).getDate();
  
  const daysOptions = React.useMemo(() => {
    const daysInSelectedMonth = getDaysInMonth(selectedYearcar || currentYear, selectedMonth || currentMonth);
    return Array.from({ length: daysInSelectedMonth - currentDate.getDate() + 1 }, (_, i) => i + currentDate.getDate());
  }, [selectedMonth, selectedYearcar, currentDate, currentMonth, currentYear]);
  

  const monthsOptions = React.useMemo(() => {
    return Array.from({ length: 12 - currentMonth + 1 }, (_, i) => i + currentMonth);
  }, [currentMonth]);

  const yearsOptions = [currentYear, currentYear + 1].map((year) => year + 543); // Convert to Buddhist year

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setisOpenDropdowncar({ date: false, month: false, year: false });
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef}> 
      <Container sx={{ maxWidth: "300px", width: "85%", margin: "0 auto" }}>
        <div className="text-center mt-8">
          <h1 className="text-black">วันที่ต้องการให้เริ่มคุ้มครอง</h1>
          <p className="text-black mt-2">คุณสามารถซื้อประกันล่วงหน้าได้สูงสุด 90 วัน โดยวันที่เลือกจะมีผลต่อค่าเบี้ยประกัน</p>
        </div>

        <div className="flex space-x-4 justify-center mt-4">
          {/* Dropdown สำหรับเลือกวัน */}
          <div className="relative mt-4 flex-auto">
            <div
              onClick={() => handleToggleDropdown('date')}
              className="shadow border rounded-md p-3 w-full bg-white text-gray-700 cursor-pointer flex justify-between items-center"
            >
              <span>{selectedDatecar || "เลือกวัน"}</span>
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: isOpenDropdowncar.date ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
              </motion.div>
            </div>
            {isOpenDropdowncar.date && (
              <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg">
                {daysOptions.map((day) => (
                  <div key={day} onClick={() => handleDateChange(day)} className="flex items-center p-2 hover:bg-gray-100 text-black cursor-pointer">{day}</div>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown สำหรับเลือกเดือน */}
          <div className="relative mt-4 flex-1">
            <div
              onClick={() => handleToggleDropdown('month')}
              className="shadow border rounded-md p-3 w-full bg-white text-gray-700 cursor-pointer flex justify-between items-center"
            >
              <span>{selectedMonth ? ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"][selectedMonth - 1] : "เลือกเดือน"}</span>
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: isOpenDropdowncar.month ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
              </motion.div>
            </div>
            {isOpenDropdowncar.month && (
              <div className="absolute z-10 mt-1 w-full bg-white border text-black border-gray-300 rounded-md shadow-lg">
                {monthsOptions.map((month) => (
                  <div key={month} onClick={() => handleMonthChange(month)} className="flex items-center p-2 hover:bg-gray-100 cursor-pointer">
                    {["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"][month - 1]}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dropdown สำหรับเลือกปี */}
          <div className="relative mt-4 flex-1">
            <div
              onClick={() => handleToggleDropdown('year')}
              className="shadow border rounded-md p-3 w-full bg-white text-gray-700 cursor-pointer flex justify-between items-center"
            >
              <span>{selectedYearcar ? selectedYearcar + 543 : "เลือกปี"}</span>
              <motion.div
                initial={{ rotate: 0 }}
                animate={{ rotate: isOpenDropdowncar.year ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
              </motion.div>
            </div>
            {isOpenDropdowncar.year && (
              <div className="absolute z-10 mt-1 w-full bg-white border text-black border-gray-300 rounded-md shadow-lg">
                {yearsOptions.map((year) => (
                  <div key={year} onClick={() => handleYearcarChange(year - 543)} className="flex items-center p-2 hover:bg-gray-100 cursor-pointer">{year}</div>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
