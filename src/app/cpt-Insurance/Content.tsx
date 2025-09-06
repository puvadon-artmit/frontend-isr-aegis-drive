import React from "react";
import CPT from "../image/doc/พรบ.png";
import Image from "next/image";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import "../css/button-send.css";

export default function Content() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 pt-80 sm:pt-60 lg:pt-24 md:pt-40 xl:pt-40">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-3xl">
        <h2 className="text-xl md:text-2xl font-bold mb-8 text-center text-black">
          ข้อมูลผู้เอาประกัน (เจ้าของรถ)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            {/* ช่องติ๊กถูก พ.ร.บ. */}
            <div className="flex flex-col items-center md:items-start bg-gray-50 p-2 rounded-lg shadow-md">
              <div className="flex items-center justify-between w-full">
                <div className="flex items-center space-x-4">
                  <input
                    id="insuranceCheckbox"
                    type="checkbox"
                    className="form-checkbox h-5 w-5 text-blue-600"
                  />
                  <div className="flex flex-col">
                    <label
                      className="text-gray-700 text-lg font-bold"
                      htmlFor="insuranceCheckbox"
                    >
                      เพิ่ม พ.ร.บ.
                    </label>
                    <p className="text-gray-600 text-base">(+ 645.21 บาท/ปี)</p>
                  </div>
                </div>
                <Image
                  src={CPT}
                  width={50}
                  height={50}
                  alt="Picture of the author"
                  className="rounded-lg mr-4"
                />
              </div>

              <p className="mt-4 text-gray-600 text-sm text-center md:text-left">
                พ.ร.บ. จะจัดส่งให้พร้อมกรมธรรม์ประกันรถยนต์ ภายใน 15 วัน
                หากต้องการเลขที่ พ.ร.บ. ด่วน ทัก LINE @ISRBYAegis Drive
              </p>
            </div>

            <div className="flex justify-between w-full mt-4">
              <p className="text-gray-500">รับประกันโดย</p>
              <p className="text-black text-right">
                คุ้มภัยโตเกียวมารีนประกันภัย
              </p>
            </div>

            <div className="flex justify-between w-full mt-4">
              <p className="text-gray-500">เบี้ยประกัน</p>
              <p className="text-black text-right">5,700.00 บาท/ปี</p>
            </div>

            <hr className="w-48 h-1 mx-auto my-4 bg-gray-100 border-0 rounded mt-8" />

            <div className="flex justify-between w-full mt-4">
              <p className="text-black text-lg">เบี้ยประกันรวม</p>

              <div className="flex flex-col items-end">
                <p className="text-black text-right">5,700.00 บาท</p>
                <p className="text-black text-right text-[12px]">
                  ผ่อนเริ่มต้น 950.00 บาท/เดือน
                </p>
              </div>
            </div>
          </div>

          {/* ช่องกรอกข้อมูล เลขบัตรประชาชน */}
          <div>
            <input
              id="idInput"
              type="text"
              className="shadow appearance-none border rounded w-full bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="เลขบัตรประชาชน"
            />

            <div className="relative mt-4 w-full">
              <select
                id="idDropdown"
                defaultValue=""
                className="shadow appearance-none border rounded w-full bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline pr-10"
              >
                <option value="" disabled>
                  คำนำหน้า
                </option>
                <option value="mr">นาย</option>
                <option value="mrs">นาง</option>
                <option value="ms">นางสาว</option>
              </select>
              <span className="absolute right-3 top-2">
                <KeyboardArrowDownIcon className="text-black" />
              </span>
            </div>

            <input
              id="idInput"
              type="text"
              className="shadow appearance-none mt-4 border rounded w-full bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="ชื่อ-นามสกุล ตามเลขบัตรประชาชน"
            />

            <div className="flex space-x-9  justify-center mt-4">
              {/* Dropdown สำหรับวัน */}

              <div className="relative">
                <select
                  id="dayDropdown"
                  className="appearance-none shadow-lg border rounded bg-white py-2 px-3 pr-10 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  defaultValue=""
                >
                  <option value="" disabled>
                    วัน
                  </option>
                  {[...Array(31)].map((_, day) => (
                    <option key={day + 1} value={day + 1}>
                      {day + 1}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-black">
                  <KeyboardArrowDownIcon />
                </div>
              </div>

              <div className="relative">
                <select
                  id="monthDropdown"
                  className="shadow appearance-none border rounded bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline pr-8"
                  defaultValue=""
                >
                  <option value="" disabled>
                    เดือน
                  </option>
                  {[
                    "มกราคม",
                    "กุมภาพันธ์",
                    "มีนาคม",
                    "เมษายน",
                    "พฤษภาคม",
                    "มิถุนายน",
                    "กรกฎาคม",
                    "สิงหาคม",
                    "กันยายน",
                    "ตุลาคม",
                    "พฤศจิกายน",
                    "ธันวาคม",
                  ].map((month, index) => (
                    <option key={index + 1} value={index + 1}>
                      {month}
                    </option>
                  ))}
                </select>

                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-black">
                  <KeyboardArrowDownIcon />
                </div>
              </div>

              <div className="relative">
                <select
                  id="yearDropdown"
                  className="shadow appearance-none border rounded bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline pr-8"
                  defaultValue=""
                >
                  <option value="" disabled>
                    ปี
                  </option>
                  {[...Array(100)].map((_, index) => (
                    <option key={index} value={1920 + index}>
                      {1920 + index + 543}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-black">
                  <KeyboardArrowDownIcon />
                </div>
              </div>
            </div>

            <input
              id="idInput"
              type="text"
              className="shadow appearance-none mt-4 border rounded w-full bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="อีเมล"
            />

            <input
              id="idInput"
              type="text"
              className="shadow appearance-none mt-4 border rounded w-full bg-white py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="เบอร์โทร"
            />
          </div>
        </div>

        <div className="flex items-center justify-center mt-8">
          <button className="send-button">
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
  );
}
