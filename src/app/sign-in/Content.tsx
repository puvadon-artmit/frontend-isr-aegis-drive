"use client";

import React, { useState, FormEvent } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import Popup from "./Popup";
import Logoaegis_drive from "../image/logo.png";
import Image from "next/image";
import logo_aegis_drive from "@/app/image/Aegis-Drive-White.png";
import icon_sign_in from "../image/manage/login-b.png";
import '../css/background.css'

export default function Login() {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}user/sign-in`,
        {
          username,
          password,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data.Login) {
        console.log("Login successful!", response.data);
        setError(response.data.Login);
        setShowPopup(true);
        router.push("/admin/dashboard");
      } else {
        setError("เกิดข้อผิดพลาดในการเข้าสู่ระบบ");
        setShowPopup(true);
      }
    } catch (error: any) {
      if (error.response && error.response.data) {
        setError(error.response.data.error || "เกิดข้อผิดพลาดในการเข้าสู่ระบบ");
      } else {
        setError("เกิดข้อผิดพลาดในการเข้าสู่ระบบ");
      }
      setShowPopup(true);
    }
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white p-12 rounded-2xl shadow-lg w-96 transform transition-transform">
        <div className="flex justify-center mb-6">
          <Image
            src={Logoaegis_drive}
            alt="Logo"
            width={100}
            height={100}
            className="rounded-lg h-10 w-24 no-drag"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700">
              Username
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2 block w-full p-3 border border-gray-300 rounded-lg shadow-md focus:ring focus:ring-[#01345d] transition duration-200 bg-gray-50 text-gray-900 focus:outline-none"
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 block w-full p-3 border border-gray-300 rounded-lg shadow-md focus:ring focus:ring-[#01345d] transition duration-200 bg-gray-50 text-gray-900 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#02345d] text-white font-semibold py-3 rounded-lg shadow-md hover:bg-blue-800 transition duration-300 flex items-center justify-center"
          >
            เข้าสู่ระบบ
            <Image
              src={icon_sign_in}
              alt="Logo"
              width={24}
              height={24}
              className="ml-2"
            />
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            หากเข้าสู่ระบบไม่ได้โปรดแจ้ง{" "}
            <span className="text-indigo-500 hover:underline">ผู้ดูแลระบบ</span>
          </p>
        </div>
      </div>
      {showPopup && <Popup message={error} onClose={handleClosePopup} />}
    </div>
  );
}
