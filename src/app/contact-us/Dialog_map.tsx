"use client";
import React, { useState } from "react";
import Map from "../image/contact/route.png"; 
import Image from "next/image";

export default function Dialog_map() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [question, setQuestion] = useState<string>("");
  const [error, setError] = useState<boolean>(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setError(false);
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = () => {
    if (!validateEmail(email)) {
      setError(true);
      return;
    }

    handleClose();
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleOpen}
        className="text-white bg-[#00345c] hover:bg-[#9c9c9c] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
      >
        ดูแผนที่
      </button>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center w-full bg-gray-800 bg-opacity-75 z-1000 p-3 mt-28 sm:mt-16"
          onClick={handleClose}
        >
          <div
            className="relative bg-white rounded-lg w-full max-w-4xl p-6 z-60"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="text-lg mb-4 text-center">ที่อยู่ของเรา</h1>

            <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded" />

            {/* ใส่ภาพ map ให้อยู่ที่มุมบนซ้าย */}
            <div className="absolute top-[-20px] right-[-16px]">
              <Image
                src={Map} 
                alt="Map"
                width={100} 
                height={100} 
                className="rounded-lg h-14 w-14" 
              />
            </div>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3188.934953802183!2d102.74098965503254!3d16.449300539504744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31226114aea4bfa7%3A0xa3d980fbc7e6402e!2z4Liu4Lit4LiZ4LiU4LmJ4Liy4Lih4Liw4Lil4Li04Lin4Lix4Lil4Lii4LmMIOC4quC4s-C4meC4seC4geC4h-C4suC4meC5g-C4q-C4jeC5iA!5e0!3m2!1sth!2sth!4v1703144086201!5m2!1sth!2sth"
              width="100%"
              className="w-full rounded-lg h-[380px] mt-4"
              style={{
                border: "0",
                borderRadius: "12px",
                margin: "0 auto",
                display: "block",
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            />

            <div className="flex justify-center mt-4">
              <button
                type="button"
                onClick={handleClose}
                className="text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5 me-2"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
