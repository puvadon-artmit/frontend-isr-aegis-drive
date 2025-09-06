"use client";
import React, { useState, useEffect } from "react";
import { MaterialReactTable,  } from "material-react-table";
import axios from "axios";
import {
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  Box,
  Button,
} from "@mui/material";
import AddGarage from "./Add_Garage";
import Image from "next/image";
import Swal from "sweetalert2";
import Excel from "../../image/admain/excel.png";
import { Kanit } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";


const kanit = Kanit({
  subsets: ["latin"],
  weight: ["400", "700"],
});

const theme = createTheme({
  typography: {
    fontFamily: kanit.style.fontFamily,
  },
});

export default function ServiceCenters() {
  const [serviceCenters, setServiceCenters] = useState<ServiceCenter[]>([]);
  const [filteredData, setFilteredData] = useState<ServiceCenter[]>([]);
  const [filterType, setFilterType] = useState<string>("");
  const [geographies, setGeographies] = useState<Geography[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districts, setDistricts] = useState<District[]>([]);
  const [selectedGeo, setSelectedGeo] = useState<number | null>(null);
  const [selectedProvince, setSelectedProvince] = useState<number | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState<number | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [openEditDialog, setOpenEditDialog] = useState(false);

  const fetchServiceCenters = () => {
    axios
      .get<ServiceCenter[]>(
        `${process.env.NEXT_PUBLIC_API_URL}service-center/get-all-admin`
      )
      .then((response) => {
        setServiceCenters(response.data);
        setFilteredData(response.data); 
      })
      .catch((error) =>
        console.error("Error fetching service centers:", error)
      );
  };

  useEffect(() => {
    fetchServiceCenters();
  }, []);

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

  // Fetch districts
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

  // Filter data
  const filterData = () => {
    let filtered = serviceCenters;

    // Filter by service type
    if (filterType) {
      filtered = filtered.filter((center) => center.type_repair === filterType);
    }

    // Filter by province
    if (selectedProvince) {
      const provinceName = provinces.find(
        (p) => p.province_id === selectedProvince
      )?.province_name;
      if (provinceName) {
        filtered = filtered.filter((center) =>
          center.address.includes(provinceName)
        );
      }
    }

    // Filter by district
    if (selectedDistrict) {
      const districtName = districts.find(
        (d) => d.district_id === selectedDistrict
      )?.district_name;
      if (districtName) {
        filtered = filtered.filter((center) =>
          center.address.includes(districtName)
        );
      }
    }

    setFilteredData(filtered);
  };

  const resetFilters = () => {
    setSelectedGeo(null);
    setFilterType("");
    setSelectedProvince(null);
    setSelectedDistrict(null);
    setFilteredData([]);
  };

  const handleStatusUpdate = async (rowData: any) => {
    const newStatus = rowData.status === "Disable" ? "Activate" : "Disable";

    const result = await Swal.fire({
      title: `คุณต้องการเปลี่ยนสถานะนี้เป็น ${newStatus} หรือไม่?`,
      text: `คุณต้องการอัพเดทสถานะของ ${rowData.summary} หรือไม่?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `ใช่, เปลี่ยนเป็น ${newStatus}`,
      cancelButtonText: "ยกเลิก",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}service-center/update-service-center/${rowData.service_center_id}`,
          { status: newStatus },
          { withCredentials: true }
        );

        if (response.data.message === "Service Center updated successfully") {
          Swal.fire(
            "สำเร็จ",
            `สถานะถูกเปลี่ยนเป็น ${newStatus} แล้ว`,
            "success"
          );
          fetchServiceCenters();
        }
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการอัพเดทสถานะ:", error);
        Swal.fire("เกิดข้อผิดพลาด", "ไม่สามารถอัพเดทสถานะได้", "error");
      }
    }
  };

  const handleEdit = (rowData: any) => {
    setEditData(rowData);
    setOpenEditDialog(true);
  };

  const handleSaveEdit = async () => {
    setOpenEditDialog(false);

    if (!editData) return;
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่?",
      text: "คุณต้องการอัพเดทข้อมูลนี้ใช่ไหม?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, อัพเดทเลย!",
      cancelButtonText: "ยกเลิก",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}service-center/update-service-center/${editData.service_center_id}`,
          editData,
          { withCredentials: true }
        );
        if (response.data.message === "Service Center updated successfully") {
          Swal.fire("สำเร็จ", "อัพเดทข้อมูลเรียบร้อยแล้ว", "success");
          fetchServiceCenters();
        }
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการอัพเดทข้อมูล:", error);
        Swal.fire("เกิดข้อผิดพลาด", "ไม่สามารถอัพเดทข้อมูลได้", "error");
      }
    }
  };

  const columns = [
    {
      accessorKey: "service_center_name",
      header: "ชื่ออู่",
    },
    {
      accessorKey: "type_repair",
      header: "ประเภทบริการ",
    },
    {
      accessorKey: "address",
      header: "ที่อยู่",
    },
    {
      accessorKey: "phone_number",
      header: "เบอร์โทรศัพท์",
    },
    {
      accessorKey: "business_hours",
      header: "เวลาทำการ",
    },
    {
      accessorKey: 'status',
      header: 'สถานะ',
      accessorFn: (row:ServiceCenter) => {
        return row.status === 'Activate' ? 'เปิดการใช้งาน' : row.status === 'Disable' ? 'ปิดใช้งาน' : 'ไม่ทราบสถานะ';
      },
    },
    {
      header: "แก้ไข",
      Cell: ({ row }: any) => (
        <button
          className="px-4 py-2 rounded-md text-white bg-yellow-500 hover:bg-yellow-700"
          onClick={() => handleEdit(row.original)}
        >
          แก้ไข
        </button>
      ),
    },
    {
      header: "การใช้งาน",
      Cell: ({ row }: any) => (
        <button
          type="button"
          onClick={() => handleStatusUpdate(row.original)}
          className={`text-white ${
            row.original.status === "Disable"
              ? "bg-blue-500 hover:bg-blue-800"
              : "bg-red-500 hover:bg-red-800"
          } focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-md text-sm px-5 py-2.5 text-center me-2 mb-2`}
        >
          {row.original.status === "Disable" ? "เปิดการใช้งาน" : "ปิดการใช้งาน"}
        </button>
      ),
    },
  ];


  return (
    <ThemeProvider theme={theme}>
    <Box>
      <h1 className="text-center text-xl text-black mb-4">จัดการอู่ซ่อมรถ</h1>
      <hr className="w-48 h-1 mx-auto my-4 bg-gray-300 border-0 rounded mb-6" />

      <div className="text-center mb-6">
        <div className="inline space-x-4">
          {/* Dropdown เลือกภาค */}
          <FormControl className="w-[160px]">
            <InputLabel>เลือกภาค</InputLabel>
            <Select
              value={selectedGeo || ""}
              onChange={(e) => setSelectedGeo(Number(e.target.value))}
              displayEmpty
              className="h-12"
            >
              {/* <MenuItem value="">ทั้งหมด</MenuItem> */}
              {geographies.map((geo) => (
                <MenuItem key={geo.geo_id} value={geo.geo_id}>
                  {geo.geo_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Dropdown เลือกจังหวัด */}
          <FormControl className="w-[160px]">
            <InputLabel>เลือกจังหวัด</InputLabel>
            <Select
              value={selectedProvince || ""}
              onChange={(e) => setSelectedProvince(Number(e.target.value))}
              disabled={!provinces.length}
              className="h-12"
            >
              <MenuItem value="">ทั้งหมด</MenuItem>
              {provinces.map((province) => (
                <MenuItem
                  key={province.province_id}
                  value={province.province_id}
                >
                  {province.province_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Dropdown เลือกอำเภอ */}
          <FormControl className="w-[160px]">
            <InputLabel>เลือกอำเภอ</InputLabel>
            <Select
              value={selectedDistrict || ""}
              onChange={(e) => setSelectedDistrict(Number(e.target.value))}
              disabled={!districts.length}
              className="h-12"
            >
              <MenuItem value="">ทั้งหมด</MenuItem>
              {districts.map((district) => (
                <MenuItem
                  key={district.district_id}
                  value={district.district_id}
                >
                  {district.district_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Dropdown เลือกประเภทบริการ */}
          <FormControl className="w-[200px]">
            <InputLabel>เลือกประเภทบริการ</InputLabel>
            <Select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              displayEmpty
              className="h-12"
            >
              <MenuItem value="อู่ซ่อม">ซ่อมอู่</MenuItem>
              <MenuItem value="ร้านซ่อมกระจก">ร้านซ่อมกระจก</MenuItem>
              <MenuItem value="ศูนย์บริการ">ศูนย์บริการ</MenuItem>
            </Select>
          </FormControl>

          <button
            onClick={filterData}
            className="px-3 py-1 bg-[#0f3654] text-white text-sm h-10 mt-2 rounded-full"
          >
            กรองข้อมูล
          </button>
          <button
            onClick={resetFilters}
            className="px-3 py-1 bg-gray-500 text-white rounded-full ml-2 text-sm h-10 mt-2"
          >
            รีเซ็ตการกรอง
          </button>
        </div>
      </div>

      <div className="flex justify-end space-x-2 mt-10">
        <button
          type="button"
          className="flex items-center font-medium rounded-full text-sm px-5 py-[13px] me-2 mb-2 text-white bg-[#258834] hover:bg-green-800 focus:outline-none"
        >
          <Image
            src={Excel}
            alt="โปรไฟล์"
            width={20}
            height={20}
            className="rounded-lg mr-2 h-5 w-5"
          />
          export excel
        </button>
        <AddGarage onAddSuccess={fetchServiceCenters} />
      </div>

      <MaterialReactTable
        columns={columns}
        data={filteredData}
        enableSorting
        enablePagination
      />

      {/* Edit Dialog */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
        <DialogContent>
          <h2 className="text-lg mb-4">แก้ไขคำถาม</h2>
          <TextField
            fullWidth
            label="ชื่ออู่"
            value={editData?.service_center_name || ""}
            onChange={(e) =>
              setEditData({ ...editData, service_center_name: e.target.value })
            }
            margin="normal"
          />

          <FormControl fullWidth margin="normal">
            <InputLabel>ประเภทบริการ</InputLabel>
            <Select
              label="ประเภทบริการ"
              name="type_repair"
              value={editData?.type_repair || ""}
              onChange={(e) =>
                setEditData({ ...editData, type_repair: e.target.value })
              }
            >
              <MenuItem value="อู่ซ่อม">อู่ซ่อม</MenuItem>
              <MenuItem value="ศูนย์บริการ">ศูนย์บริการ</MenuItem>
              <MenuItem value="ร้านซ่อมกระจก">ร้านซ่อมกระจก</MenuItem>
            </Select>
          </FormControl>

          <TextField
            fullWidth
            label="address"
            value={editData?.address || ""}
            onChange={(e) =>
              setEditData({ ...editData, address: e.target.value })
            }
            margin="normal"
          />
          <TextField
            fullWidth
            label="phone_number"
            value={editData?.phone_number || ""}
            onChange={(e) =>
              setEditData({ ...editData, phone_number: e.target.value })
            }
            margin="normal"
          />

          <TextField
            fullWidth
            label="business_hours"
            value={editData?.business_hours || ""}
            onChange={(e) =>
              setEditData({ ...editData, business_hours: e.target.value })
            }
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded"
            onClick={handleSaveEdit}
          >
            บันทึก
          </button>
          <button
            className="px-4 py-2 bg-gray-300 text-black rounded"
            onClick={() => setOpenEditDialog(false)}
          >
            ปิด
          </button>
        </DialogActions>
      </Dialog>
    </Box>
    </ThemeProvider>
  );
}
