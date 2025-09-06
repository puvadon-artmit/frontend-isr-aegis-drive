"use client"
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import Container from '@mui/material/Container';

export default function SelectBirthday() {
    const currentYearbirthday = new Date().getFullYear();
    const minYear = currentYearbirthday - 100 + 543; // ปีต่ำสุด (พ.ศ.)
    const maxYear = currentYearbirthday - 20 + 543; // ปีสูงสุด (พ.ศ. 18 ปี)

    const [selectedYearbirthday, setSelectedYearbirthday] = React.useState<number | "">("");
    const [isOpenYearbirthday, setisOpenYearbirthday] = React.useState(false);
    const [yearOptions, setYearOptions] = React.useState<number[]>([]);
    
    // สร้างการอ้างอิงถึง Dropdown
    const dropdownRef = useRef<HTMLDivElement | null>(null);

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
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setisOpenYearbirthday(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef]);

    return (
        <div>
           
            <Container>
                {/* Dropdown สำหรับเลือกปี */}
                <div className="relative mt-8" ref={dropdownRef}>
                    <div
                        onClick={() => setisOpenYearbirthday(!isOpenYearbirthday)}
                        className="shadow border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white text-gray-700 cursor-pointer flex justify-between items-center"
                    >
                        <span>{selectedYearbirthday ? selectedYearbirthday : "เลือกปี"}</span>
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

                <p>
                    ปีเกิด: {selectedYearbirthday ? selectedYearbirthday : "ยังไม่ได้เลือกปี"}
                </p>
            </Container>
        </div>
    );
}
