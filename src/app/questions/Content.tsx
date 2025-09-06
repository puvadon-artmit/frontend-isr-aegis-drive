"use client";
import React, { useState, useEffect, useRef } from "react";
import Item1 from "./Item1";
import Item2 from "./Item2";
import Image from "next/image";
import imgquestion from "../image/question/question-mark.png";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <div style={{ padding: "24px" }}>{children}</div>}
    </div>
  );
}

interface QuestionProps {
  question?: TypeQuestion[];
}

export default function Content({ question = [] }: QuestionProps) {
  const [value, setValue] = useState(0);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setValue(parseInt(event.target.value));
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
      <div className="flex items-center justify-center mt-10 mb-5">
        <p className="text-center text-4xl mr-[8px]">คำถามที่พบบ่อย</p>
        <Image
          src={imgquestion}
          width={50}
          height={50}
          alt="question icon"
          className="mb-4"
          style={{ transform: "rotate(25deg)" }}
        />
      </div>

      <div className="flex justify-center mb-5 relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(!open)}
          className="bg-white text-black px-8 py-2 text-lg rounded-lg w-64 sm:w-96 flex items-center justify-between"
        >
          เลือกหัวข้อคำถาม
          <KeyboardArrowDownIcon
            className={`transition-transform duration-300 ${
              open ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
        {open && (
          <div className="absolute bg-white border border-gray-300 rounded-lg w-72 sm:w-96 z-10 shadow-lg mt-12">
            <button
              className="block px-6 py-3 text-left w-full text-black text-base hover:bg-gray-100"
              onClick={() => {
                setValue(0);
                setOpen(false);
              }}
            >
              ซื้อประกันกับ Aegis Drive
            </button>
            <button
              className="block px-6 py-3 text-left w-full text-base text-black hover:bg-gray-100"
              onClick={() => {
                setValue(1);
                setOpen(false);
              }}
            >
              ประกันรถยนต์
            </button>
            <button
              className="block px-6 py-3 text-left w-full text-base text-black hover:bg-gray-100"
              onClick={() => {
                setValue(2);
                setOpen(false);
              }}
            >
              ประกันรถยนต์ไฟฟ้า
            </button>
            <button
              className="block px-6 py-3 text-left w-full text-base text-black hover:bg-gray-100"
              onClick={() => {
                setValue(3);
                setOpen(false);
              }}
            >
              ประกันการเดินทาง
            </button>
          </div>
        )}
      </div>

      <CustomTabPanel value={value} index={0}>
        <Item1 question={question} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Item2 />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        {/* <Item3/> */}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        {/* <Item5/> */}
      </CustomTabPanel>
    </div>
  );
}
