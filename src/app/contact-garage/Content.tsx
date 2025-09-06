"use client";
import * as React from "react";
import { useState, useEffect } from "react";
import Container from "@mui/material/Container";
import repair_icon from "../image/contact-garage/repair-shop.png";
import car_repair_icon from "../image/contact-garage/car-repair.png";
import Image from "next/image";
import Pagination from "@mui/material/Pagination";
import Aegis_Aegis_AutoLogo from "../image/contact-garage/291228117_554366029569021_914429797221125286_n.jpg";
import googlemap from "../image/contact-garage/google-maps.png";
import recommend from "../image/contact-garage/reliability (1).png";
import Phone from "../image/contact-garage/mobile.png";
import Link from "next/link";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import PhoneIcon from "@mui/icons-material/Phone";
import axios from "axios";
import GeographyDropdown from "./GeographyDropdown";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import SearchIcon from '@mui/icons-material/Search';


const calculateDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
};

export default function Content({ servicecenter = [] }: ServiceCenterProps) {
  const [searchQuery, setSearchQuery] = React.useState<string>("");
  const [filterType, setFilterType] = React.useState<string>("");
  const [isSearched, setIsSearched] = useState(false);
  const [geographies, setGeographies] = useState<Geography[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [selectedGeo, setSelectedGeo] = useState<number | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
  const [isDropdawOpen, setIsDropdawOpen] = useState(false);

  const [filteredServiceCenter, setFilteredServiceCenter] =
    React.useState<TypeServiceCenter[]>(servicecenter);
  const [page, setPage] = useState<number>(1);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [distance, setDistance] = useState<number>(10);
  const rowsPerPage = 3;

  React.useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          console.log(error);
        }
      );
    }
  }, []);

  const handleSearch = () => {
    console.log("Selected Province: ", selectedProvince);
    console.log("Selected District: ", selectedDistrict);

    const newFilteredServiceCenter = servicecenter.filter((center) => {
      const matchesSearch =
        center.service_center_name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        center.address.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesProvince = selectedProvince
        ? center.address
            .toLowerCase()
            .includes(
              provinces
                .find((p) => p.province_id === selectedProvince)
                ?.province_name.toLowerCase() || ""
            )
        : true;

      const matchesDistrict = selectedDistrict
        ? center.address
            .toLowerCase()
            .includes(
              districts
                .find((d) => d.district_id === selectedDistrict)
                ?.district_name.toLowerCase() || ""
            )
        : true;

      const matchesType = filterType ? center.type_repair === filterType : true;

      return matchesSearch && matchesProvince && matchesDistrict && matchesType;
    });

    console.log("Filtered Service Centers: ", newFilteredServiceCenter);

    setFilteredServiceCenter(newFilteredServiceCenter);
  };

  const handleSearchNearby = () => {
    if (userLocation) {
      const newFilteredServiceCenter = servicecenter
        .map((center) => {
          const [centerLat, centerLon] = center.location
            .split(",")
            .map((coord) => parseFloat(coord.trim()));
          const distanceCalculated = calculateDistance(
            userLocation.lat,
            userLocation.lon,
            centerLat,
            centerLon
          );
          return { ...center, distance: distanceCalculated };
        })
        .filter((center) => {
          const matchesSearch =
            center.service_center_name
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            center.address.toLowerCase().includes(searchQuery.toLowerCase());
          const matchesType = filterType
            ? center.type_repair === filterType
            : true;
          return matchesSearch && matchesType && center.distance <= distance;
        });

      setFilteredServiceCenter(newFilteredServiceCenter);
      setIsSearched(true);
    }
  };

  const handleDistanceChange = (
    event: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setDistance(parseInt(event.target.value));
  };

  const indexOfLastItem = page * rowsPerPage;
  const indexOfFirstItem = indexOfLastItem - rowsPerPage;
  const currentData = filteredServiceCenter.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const handleChangePage = (
    event: React.ChangeEvent<unknown>,
    value: number
  ) => {
    setPage(value);
  };

  useEffect(() => {
    axios
      .get<Geography[]>(
        `${process.env.NEXT_PUBLIC_API_URL}geography/get-geography`
      )
      .then((response) => setGeographies(response.data))
      .catch((error) => console.error("Error fetching geographies:", error));
  }, []);

  useEffect(() => {
    if (selectedGeo !== null) {
      axios
        .get<Province[]>(
          `${process.env.NEXT_PUBLIC_API_URL}geography/get-provinces?geo_id=${selectedGeo}`
        )
        .then((response) => setProvinces(response.data))
        .catch((error) => console.error("Error fetching provinces:", error));
    } else {
      setProvinces([]); 
    }
  }, [selectedGeo]);


  useEffect(() => {
    if (selectedProvince !== null) {
      axios
        .get<District[]>(
          `${process.env.NEXT_PUBLIC_API_URL}geography/get-districts?province_id=${selectedProvince}`
        )
        .then((response) => setDistricts(response.data))
        .catch((error) => console.error("Error fetching districts:", error));
    } else {
      setDistricts([]);
    }
  }, [selectedProvince]);

  return (
    <Container
      className="text-black bg-white rounded-lg shadow-xl sm:pb-14 pb-14"
      maxWidth="lg"
    >
      <div className="flex items-center justify-center pt-4 mb-2">
        <p className="text-center text-2xl sm:text-4xl mr-[8px]">
          ค้นหาอู่/ศูนย์บริการในเครือ
        </p>
        <Image
          src={repair_icon}
          width={50}
          height={50}
          alt="repair icon"
          className="mb-4 ml-4"
        />
      </div>

      <div className="container mx-auto p-6 bg-white rounded-lg shadow-md max-w-2xl">
        <div className="flex items-center justify-start mb-6">
          <div>
            <p className="text-sm mt-2">
              หากคุณกำลังมองหา{" "}
              <span className="font-bold"> ศูนย์บริการซ่อมรถยนต์ </span>
              ที่เราภูมิใจนำเสนอมากที่สุด
              <span className="font-bold text-[#fe971e]"> Aegis Auto </span>
              คือคำตอบที่ดีที่สุดสำหรับคุณ! เรามีบริการครบวงจร
              พร้อมให้บริการด้วยความใส่ใจ และมาตรฐานระดับมืออาชีพ
            </p>
          </div>
        </div>

        {/* ปุ่มคลิกไปที่เว็บไซต์ */}
        <div className="flex justify-center">
          <Link
            href="https://www.Aegis Autofastfit.com/th/find-location"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="flex items-center px-6 py-2 bg-black border-2 text-white rounded-lg hover:border-2 hover:text-[#fe971e] hover:border-[#fe971e]">
              <Image
                src={Aegis_Aegis_AutoLogo}
                alt="AutoClick Logo"
                width={40}
                height={40}
                className="mr-2 h-10 w-10"
              />
              เยี่ยมชมเว็บไซต์
            </button>
          </Link>
        </div>
      </div>

      {/* จำนวนอู่ที่ค้นพบ */}
      <div className="hidden md:block">
        <div className="flex justify-end mb-4">
          <p className="text-lg mt-4">
            พบ {filteredServiceCenter.length} อู่/ศูนย์บริการ
          </p>
          <Image
            src={car_repair_icon}
            width={50}
            height={50}
            alt="repair icon"
            className="ml-1 h-10 w-10"
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between  sm:space-x-3">
        {/* Box Filter ด้านข้าง */}
        <div className="w-full md:w-1/4 p-4 border rounded shadow-md mb-4 md:mb-0 h-2/4">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xl font-semibold">ตัวกรอง</h4>
            <RestartAltIcon
              className="text-black cursor-pointer"
              onClick={() => {
                setSearchQuery("");
                setFilterType("");
                setSelectedGeo(0);
                setSelectedProvince(0);
                setSelectedDistrict(0);
                setDistance(10);
                setFilteredServiceCenter(servicecenter);
              }}
            />
          </div>

          {/* ช่องค้นหา */}
          <input
            type="text"
            className="w-full p-2 border rounded mb-4 bg-white"
            placeholder="ค้นหาชื่ออู่"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div>
          <button
              onClick={() => setIsDropdawOpen(!isDropdawOpen)}
              className="w-full p-2 text-white rounded bg-[#888888] hover:bg-[#404040] mb-4"
            >
              {isDropdawOpen ? (
                <>
                  <span>ซ่อนตัวเลือกการกรองข้อมูล</span>
                  <ExpandLessIcon className="ml-6" />
                </>
              ) : (
                <>
                  <span>แสดงตัวเลือกการกรองข้อมูล</span>
                  <ExpandMoreIcon className="ml-4"/>
                </>
              )}
            </button>

            {/* Geography Dropdown */}
            {isDropdawOpen && (
              <div className="mb-4">
                <select
                  id="geography"
                  className="p-2 border rounded w-full bg-white text-black"
                  value={selectedGeo || ""}
                  onChange={(e) =>
                    setSelectedGeo(Number(e.target.value) || null)
                  }
                >
                  <option value="">เลือกภูมิภาค</option>
                  {geographies.map((geo) => (
                    <option key={geo.geo_id} value={geo.geo_id}>
                      {geo.geo_name}
                    </option>
                  ))}
                </select>
              </div>
              // <GeographyDropdown geographies={geographies} selectedGeo={selectedGeo} setSelectedGeo={setSelectedGeo} />
            )}

            {/* Province Dropdown */}
            {isDropdawOpen && (
              <div className="mb-4">
                <select
                  id="province"
                  className="p-2 border rounded w-full bg-white text-black"
                  value={selectedProvince || ""}
                  onChange={(e) =>
                    setSelectedProvince(Number(e.target.value) || null)
                  }
                  disabled={selectedGeo === null}
                >
                  <option value="">เลือกจังวัด</option>
                  {provinces.map((province) => (
                    <option
                      key={province.province_id}
                      value={province.province_id}
                    >
                      {province.province_name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* District Dropdown */}
            {isDropdawOpen && (
              <div className="mb-4">
                <select
                  id="district"
                  className="p-2 border rounded w-full bg-white text-black"
                  value={selectedDistrict || ""}
                  onChange={(e) =>
                    setSelectedDistrict(Number(e.target.value) || null)
                  }
                  disabled={selectedProvince === null}
                >
                  <option value="">เลือกเขตพื้นที่</option>
                  {districts.map((district) => (
                    <option
                      key={district.district_id}
                      value={district.district_id}
                    >
                      {district.district_name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Dropdown เลือกประเภทบริการ */}
            {isDropdawOpen && (
              <select
                className="w-full p-2 border rounded mb-4 bg-white"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="">เลือกประเภทบริการ</option>
                <option value="อู่ซ่อม">ซ่อมอู่</option>
                <option value="ร้านซ่อมกระจก">ร้านซ่อมกระจก</option>
                <option value="ศูนย์บริการ">ศูนย์บริการ</option>
              </select>
            )}
          </div>

          {/* ปุ่มค้นหา */}
          <button
          className="w-full p-2 text-white rounded bg-[#02345d] hover:bg-[#10273b]"
          onClick={handleSearch}
        >
          <SearchIcon className="mr-1" /> ค้นหา
        </button>
          <hr className="h-px my-4 bg-gray-200 border-0" />

          <select
            className="w-full p-2 border rounded bg-white"
            value={distance}
            onChange={handleDistanceChange}
          >
            <option value={10}>10 กิโลเมตร</option>
            <option value={20}>20 กิโลเมตร</option>
            <option value={30}>30 กิโลเมตร</option>
            <option value={50}>50 กิโลเมตร</option>
            <option value={100}>100 กิโลเมตร</option>
            <option value={150}>150 กิโลเมตร</option>
            <option value={200}>200 กิโลเมตร</option>
          </select>

          {/* ปุ่มค้นหาอู่ใกล้เคียง */}
          <button
          className="w-full p-2 text-white rounded bg-[#02345d] hover:bg-[#10273b] mt-4"
          onClick={handleSearchNearby}
        >
          <LocationOnIcon className="mr-2" /> ค้นหาอู่ใกล้ๆ ฉัน
        </button>
        </div>

        <div className="block sm:hidden">
          <div className="flex justify-end mb-4">
            <p className="text-lg mt-4">
              พบ {filteredServiceCenter.length} อู่/ศูนย์บริการ
            </p>
            <Image
              src={car_repair_icon}
              width={50}
              height={50}
              alt="repair icon"
              className="ml-1 h-10 w-10"
            />
          </div>
        </div>

        {/* แสดงรายการบริการ */}
        <div className="w-full md:w-3/4 pb-8 mx-auto">
          {currentData.length > 0 ? (
            currentData
              .sort((a, b) =>
                a.service_center_name.includes("ออโตคลิก") ? -1 : 1
              )
              .map((center, index) => (
                <div
                  key={index}
                  className={`border p-4 mb-4 rounded shadow-md ${
                    center.service_center_name.includes("ออโตคลิก")
                      ? "border-2 border-blue-500"
                      : ""
                  }`}
                >
                  {center.service_center_name.includes("ออโตคลิก") && (
                    <div className="bg-blue-100 rounded mb-3 text-[#02345d] w-auto inline-flex items-center p-2">
                      <Image
                        src={recommend}
                        alt="AutoClick Logo"
                        width={40}
                        height={40}
                        className="mr-2 h-8 w-9"
                      />
                      <strong className="text-sm sm:text-base mr-2">
                        แนะนำ
                      </strong>
                    </div>
                  )}

                  <p className="text-sm text-gray-600 mb-1">
                    {center.type_repair}
                  </p>
                  <h3 className="text-xl font-semibold">
                    {center.service_center_name}
                  </h3>
                  <p className="mt-3 flex items-center space-x-2">
                    <LocationOnIcon className="text-[#02345d]" />
                    <span className="text-black">
                      ที่อยู่: {center.address}
                    </span>
                  </p>
                  {/* <p className="flex items-center space-x-2">
          <MapIcon className="text-blue-500" />
          <span>พิกัด: {center.location}</span>
        </p> */}
                  <p className="flex items-center space-x-2 mt-2">
                    <AccessTimeIcon className="text-[#02345d]" />
                    <span className="text-black">
                      เวลาทำการ: {center.business_hours}
                    </span>
                  </p>
                  <p className="flex items-center space-x-2 mt-2">
                    <PhoneIcon className="text-[#02345d]" />
                    <span className="text-black">
                      เบอร์โทร: {center.phone_number}
                    </span>
                  </p>

                  {isSearched && center.distance !== undefined && (
                    <p className="mt-4">
                      ระยะทาง:{" "}
                      <span className="text-green-600 text-2xl pl-1 pr-1">
                        {center.distance?.toFixed(2)}{" "}
                      </span>{" "}
                      กิโลเมตร
                    </p>
                  )}

                  <div className="flex space-x-2 mt-4">
                    <a
                      href={`https://www.google.com/maps?q=${center.location}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button className="mt-4 p-3 text-sm bg-[#4285F4] text-white rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-transform transform hover:scale-105 hover:bg-[#3367D6] focus:outline-none focus:ring-2 focus:ring-blue-300">
                        <Image
                          src={googlemap}
                          width={20}
                          height={20}
                          alt="repair icon"
                          className="h-6 w-6"
                        />
                        <span>ค้นหาเส้นทาง</span>
                      </button>
                    </a>

                    <a
                      href={`tel:${center.phone_number}`}
                      rel="noopener noreferrer"
                    >
                      <button className="mt-4 p-3 text-sm bg-green-500 text-white rounded-lg shadow-lg flex items-center justify-center space-x-2 transition-transform transform hover:scale-105 hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300">
                        <Image
                          src={Phone}
                          width={20}
                          height={20}
                          alt="phone icon"
                          className="h-6 w-6"
                        />
                        <span>โทรหา {center.type_repair}</span>
                      </button>
                    </a>
                  </div>
                </div>
              ))
          ) : (
            <div className="flex justify-center sm:justify-start">
              <div className="bg-white shadow-lg rounded-lg p-6 text-center border border-gray-300">
                <h2 className="text-xl font-bold text-gray-800 mb-2">
                  ไม่มีข้อมูลอู่ซ่อม
                </h2>
                <p className="text-gray-600">ขออภัย ไม่พบข้อมูลที่คุณต้องการ</p>
              </div>
            </div>
          )}

          {/* Pagination component */}
          <div className="flex justify-center mt-4 mb-8">
            {filteredServiceCenter.length > 0 && (
              <Pagination
                count={Math.ceil(filteredServiceCenter.length / rowsPerPage)}
                page={page}
                onChange={handleChangePage}
                color="primary"
              />
            )}
          </div>
        </div>
      </div>
    </Container>
  );
}
