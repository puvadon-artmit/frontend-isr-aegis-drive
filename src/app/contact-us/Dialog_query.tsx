"use client";
import React, { useState } from "react";
import Image from "next/image";
import Call from "../image/contact/support-services.png";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";
import Popup from "./Popup";
import "../css/button-send.css";

export default function CustomDialog() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [fullName, setFullName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [policyNumber, setPolicyNumber] = useState<string>("");
  const [question, setQuestion] = useState<string>("");
  const [error, setError] = useState<boolean>(false);
  const [popupOpen, setPopupOpen] = useState<boolean>(false); 

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setError(false);
    setPopupOpen(false);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async () => {
    if (!validateEmail(email)) {
      setError(true);
      return;
    }

    const userData = {
      real_name: fullName,
      policy_number: policyNumber,
      phone_number: phone,
      email: email,
      deteil_question: question,
    };

    try {
      const response = await axios.post("/api/createUserQuestion", userData);
      console.log(response.data);
      setPopupOpen(true);
      setOpen(false);

      setFullName("");
      setPhone("");
      setPolicyNumber("");
      setEmail("");
      setQuestion("");
      setError(false);
    } catch (error) {
      console.error("Error sending data:", error);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleOpen}
        className="text-white bg-[#00345c] hover:bg-[#9c9c9c] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
      >
        ติดต่อร้องเรียน
      </button>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-1000 p-3"
          onClick={handleClose}
        >
          <div
            className="bg-white rounded-lg w-full max-w-2xl p-4 z-60 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-center text-xl text-black mb-6">
              สำหรับติดต่อเพื่อร้องเรียน
            </p>

            <div className="absolute top-[4px] left-[12px]">
              <Image
                src={Call}
                alt="Map"
                width={100}
                height={100}
                className="rounded-lg h-10 w-10"
              />
            </div>

            <div className="absolute top-[4px] right-[12px]">
              <CloseIcon onClick={handleClose} />
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap -mx-2">
                {/* ชื่อ - นามสกุล */}
                <div className="w-full md:w-1/2 px-2 mb-4">
                  <p className="text-base text-black">ชื่อ - นามสกุล</p>
                  <input
                    type="text"
                    className="border bg-white text-black border-gray-300 rounded-md p-2 w-full hover:border-2 hover:border-gray-600 focus:border-2 focus:border-gray-600 focus:outline-none"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                {/* เบอร์โทร */}
                <div className="w-full md:w-1/2 px-2 mb-4">
                  <p className="text-base text-black">เบอร์โทร</p>
                  <input
                    type="tel"
                    className="border bg-white text-black border-gray-300 rounded-md p-2 w-full hover:border-2 hover:border-gray-600 focus:border-2 focus:border-gray-600 focus:outline-none"
                    placeholder="+66"
                    value={phone}
                    onChange={(e) => {
                      let input = e.target.value.replace(/\D/g, "");

                      if (!input.startsWith("66")) {
                        input = "66";
                      }

                      if (input.length > 11) {
                        input = input.slice(0, 11);
                      }

                      setPhone("+" + input);
                    }}
                    onFocus={() => {
                      if (!phone.startsWith("+66")) {
                        setPhone("+66");
                      }
                    }}
                  />
                </div>

                {/* หมายเลขกรมธรรม์ (ถ้ามี) */}
                <div className="w-full md:w-1/2 px-2 mb-4">
                  <p className="text-base text-black">
                    หมายเลขกรมธรรม์ (ถ้ามี)
                  </p>
                  <input
                    type="text"
                    className="border bg-white text-black border-gray-300 rounded-md p-2 w-full hover:border-2 hover:border-gray-600 focus:border-2 focus:border-gray-600 focus:outline-none"
                    value={policyNumber}
                    onChange={(e) => setPolicyNumber(e.target.value)}
                  />
                </div>

                {/* อีเมล */}
                <div className="w-full md:w-1/2 px-2 mb-4">
                  <p className="text-base text-black">อีเมล</p>
                  <input
                    type="email"
                    className={`border bg-white text-black border-gray-300 rounded-md p-2 w-full hover:border-2 hover:border-gray-600 focus:border-2 focus:border-gray-600 focus:outline-none ${
                      error ? "border-red-500" : ""
                    }`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  {error && (
                    <p className="text-red-500 text-sm">
                      รูปแบบอีเมลไม่ถูกต้อง
                    </p>
                  )}
                </div>
              </div>

              <p className="text-base text-black mt-4">รายละเอียด (ถ้ามี)</p>
              <textarea
                className="border border-gray-300 bg-white text-black rounded-md p-2 w-full h-32 hover:border-2 hover:border-gray-600 focus:border-2 focus:border-gray-600 focus:outline-none"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>

            <div className="flex justify-center mt-4">
     

              <button className="send-button" onClick={handleSubmit}>
            <div className="svg-wrapper-1">
              <div className="svg-wrapper">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                >
                  <path fill="none" d="M0 0h24v24H0z"></path>
                  <path
                    fill="currentColor"
                    d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                  ></path>
                </svg>
              </div>
            </div>
            <span> ส่งข้อมูล</span>
          </button>
            </div>
          </div>
        </div>
      )}

      {popupOpen && <Popup onClose={() => setPopupOpen(false)} />}
    </div>
  );
}
