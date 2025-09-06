"use client";
import React, { useState } from 'react';
import ManSearch from "../image/policy/search.png";
import Taskcompleted from "../image/policy/completed-task.png"
import Search from "../image/policy/magnifier.png"
import Image from "next/image";

export default function Content() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [idCard, setIdCard] = useState('');
  
  const [errors, setErrors] = useState({
    firstName: false,
    lastName: false,
    phoneNumber: false,
    idCard: false,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => { 
    e.preventDefault();
    const newErrors = {
      firstName: !firstName,
      lastName: !lastName,
      phoneNumber: !phoneNumber,
      idCard: !idCard,
    };
    
    setErrors(newErrors);

    if (!Object.values(newErrors).includes(true)) {
      console.log('Searching for orders...');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-[#00213B] to-[#022f8f] p-8">
      <div className="relative bg-white p-8 rounded-lg shadow-md max-w-lg w-full">
        {/* Place the image here with absolute positioning */}
        <Image 
          src={ManSearch} 
          alt="Search" 
          className="absolute top-[-96px] right-0 w-24 h-24" 
        />
        {/* <Image 
          src={Taskcompleted} 
          alt="Search" 
          className="absolute  bottom-[-8px] left-[-10px] w-14 h-14" 
        /> */}
        <h2 className="text-2xl mb-4 text-center text-black">ค้นหารายการสั่งซื้อ</h2>
        <form className="grid grid-cols-1 gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-semibold text-black">ชื่อ</label>
            <input 
              type="text" 
              className={`text-black w-full p-2 border rounded bg-white 
                ${errors.firstName ? 'border-red-500' : 'border-gray-300'} 
                hover:border-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400`} 
              placeholder="กรุณากรอกชื่อ"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-black">นามสกุล</label>
            <input 
              type="text" 
              className={`text-black w-full p-2 border rounded bg-white 
                ${errors.lastName ? 'border-red-500' : 'border-gray-300'} 
                hover:border-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400`} 
              placeholder="กรุณากรอกนามสกุล"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-black">เบอร์โทรศัพท์มือถือ</label>
            <input 
              type="tel" 
              className={`text-black w-full p-2 border rounded bg-white 
                ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} 
                hover:border-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400`} 
              placeholder="กรุณากรอกเบอร์โทรศัพท์"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-black">หมายเลขบัตรประชาชน</label>
            <input 
              type="text" 
              className={`text-black w-full p-2 border rounded bg-white 
                ${errors.idCard ? 'border-red-500' : 'border-gray-300'} 
                hover:border-blue-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-400`} 
              placeholder="กรุณากรอกหมายเลขบัตรประชาชน"
              value={idCard}
              onChange={(e) => setIdCard(e.target.value)}
            />
          </div>
          <div className="flex justify-center mt-4">
  <button 
    type="submit" 
    className="w-full sm:w-20 bg-blue-500 text-white p-2 rounded hover:bg-blue-600 flex items-center justify-center"
  >
     ค้นหา
    <Image 
      src={Search} 
      alt="Search" 
      className="w-5 h-5 ml-2" 
    />
  
  </button>
</div>

        </form>
      </div>
    </div>
  );
}
