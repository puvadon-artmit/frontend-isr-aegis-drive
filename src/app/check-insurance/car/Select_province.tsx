import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import provinces from '../../data/Country/country_thai.json';

export default function Select_province() {
  const [selectedProvince, setSelectedProvince] = useState<string | "">("");
  const [isOpenProvince, setIsOpenProvince] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Handle province change
  const handleProvinceChange = (province: string) => {
    setSelectedProvince(province);
    setIsOpenProvince(false);
  };

  // Handle click outside of dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpenProvince(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef}>
      <h1>เลือกจังหวัด</h1>
  
        <div className="relative mt-4">
          <div
            onClick={() => setIsOpenProvince(!isOpenProvince)}
            className="shadow border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white text-gray-700 cursor-pointer flex justify-between items-center"
          >
            <span>{selectedProvince ? selectedProvince : "เลือกจังหวัด"}</span>
            <motion.div
              initial={{ rotate: 0 }}
              animate={{ rotate: isOpenProvince ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
            </motion.div>
          </div>

          {isOpenProvince && (
            <div className="absolute z-10 mt-1 w-full text-black bg-white border border-gray-300 rounded-md shadow-lg overflow-y-auto max-h-60"> {/* เพิ่ม overflow-y-auto และ max-h-60 */}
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

        {/* <p>จังหวัดที่เลือก: {selectedProvince ? selectedProvince : "ยังไม่ได้เลือกจังหวัด"}</p> */}
    
    </div>
  );
}
