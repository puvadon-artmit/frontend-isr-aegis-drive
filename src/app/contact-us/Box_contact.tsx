import React from "react";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import Image from "next/image";
import Facebook from "../image/icon_footer/facebook.png";
import Line from "../image/icon_footer/line.png";
import EmailIcon from "@mui/icons-material/Email";
import Dialog_map from './Dialog_map';
import Dialog_query from "./Dialog_query"


export default function BoxContact() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {/* Card for Phone Number */}
      <div className="bg-white shadow-md text-black rounded-lg p-4 w-full sm:w-80">
        <h2 className="text-lg font-bold text-center">ที่อยู่ของเรา</h2>
        <h1 className="mt-4">
          <LocationOnIcon className="mr-4" />
          บริษัท เอจิสไดฟ์ จำกัด{" "}
        </h1>
        <h1 className="ml-10">(มหาชน) </h1>
        <h1 className="ml-10">
        55/9 หมู่ 3 ถนนศรีจันทร์ ตำบลในเมือง อำเภอเมือง จังหวัดชลบุรี 41000{" "}
        </h1>

        <div className="flex justify-center mt-14">
          <Dialog_map />
        </div>
      </div>

      {/* Card for Social Contacts */}
      <div className="bg-white shadow-md text-black rounded-lg p-4 w-full sm:w-80">
        <h2 className="text-lg font-bold text-center mb-4 mt-1">
          การติดต่อทางโซเชียล
        </h2>
        <div className="flex justify-center">
        <ul className="space-y-3">
          {" "}
          {/* เพิ่มระยะห่างระหว่างรายการ */}
          <li className="flex items-center">
            <LocalPhoneIcon className="mr-2" /> เบอร์โทร:088-XXX-XXXX
          </li>
          <li className="flex items-center">
            <EmailIcon className="mr-2" />
            อีเมล:{" "}
            <a href="mailto:inXX@ach.co.th" className="text-red-500 ml-2">
               inXX@ach.co.th
            </a>
          </li>
          <li className="flex items-center">
            <Image
              src={Facebook}
              className="mr-2" 
              width={20}
              alt="Facebook Logo"
            />
            <span>
              เฟสบุ๊ค:{" "}
              <a
                href="https://www.facebook.com/search/top?q=aegis-drive%20%3A%aegis_drive%20group"
                className="text-blue-500"
              >
                AegisDriveGroup
              </a>
            </span>
          </li>
          <li className="flex items-center">
            <Image src={Line} className="mr-2" width={20} alt="Line Logo" />
            <span>
              ไลน์: <span className="text-green-600">@hr.aegisdrive</span>
            </span>
          </li>
        </ul>    
        </div>
        <div className="flex justify-center mt-14">
         
        </div>
      </div>

      {/* Card for Complaints */}
      <div className="bg-white shadow-md text-black rounded-lg p-4 w-full sm:w-80">
        <h2 className="text-lg text-center font-bold mb-4">สำหรับร้องเรียน</h2>
        <p className="text-center">
          โปรดแจ้งข้อมูลที่สำคัญ ได้แก่ ชื่อ-นามสกุล, อีเมล และเบอร์โทรศัพท์
          และกรุณาอธิบายรายละเอียดเกี่ยวกับเรื่องร้องเรียนของท่าน
          เพื่อให้เราสามารถช่วยเหลือท่านได้อย่างตรงจุด
        </p>
        <div className="flex justify-center mt-14">
        <Dialog_query/>

        </div>
      </div>
    </div>
  );
}
