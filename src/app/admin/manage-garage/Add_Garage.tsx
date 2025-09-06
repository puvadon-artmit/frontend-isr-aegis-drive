import React, { useState } from "react";
import axios from "axios";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import Swal from "sweetalert2";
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

export default function AddGarage({ onAddSuccess }: { onAddSuccess: () => void }) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    service_center_name: "",
    address: "",
    location: "",
    business_hours: "",
    phone_number: "",
    type_repair: "",
  });

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    handleClose();
    const result = await Swal.fire({
      title: "ยืนยันการเพิ่มอู่ซ่อมรถ?",
      text: "คุณต้องการเพิ่มอู่ซ่อมรถนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}service-center/create-service-center`,
          formData,
           {
            withCredentials: true,  
          },
        );
        if (response.data.message === "ServiceCenter created successfully") {
          Swal.fire("สำเร็จ!", "เพิ่มอู่ซ่อมรถสำเร็จ!", "success");
          onAddSuccess();
        }
      } catch (error) {
        console.error("Error:", error);
        Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถเพิ่มข้อมูลได้", "error");
      }
    }
  };

  const handleSelectChange = (key: string, value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      [key]: value,
    }));
  };
  

  return (
    <ThemeProvider theme={theme}>
      <div>
        <button onClick={handleClickOpen}  type="button" className="font-medium rounded-full text-sm px-5 py-[13px] me-2 mb-2 text-white bg-[#02345d] hover:bg-blue-800 focus:outline-none">
        เพิ่มอู่ซ่อมรถ
        </button>

        <Dialog open={open} onClose={handleClose}>
          <DialogTitle sx={{ fontFamily: kanit.style.fontFamily }}>
            เพิ่มอู่ซ่อมรถ
          </DialogTitle>
          <DialogContent>

          <FormControl fullWidth>
            <InputLabel>เลือกประเภทบริการ</InputLabel>
            <Select
              value={formData.type_repair}
              onChange={(e) => handleSelectChange("type_repair", e.target.value)}
              displayEmpty
              className="h-12"
            >
              <MenuItem value="อู่ซ่อม">ซ่อมอู่</MenuItem>
              <MenuItem value="ร้านซ่อมกระจก">ร้านซ่อมกระจก</MenuItem>
              <MenuItem value="ศูนย์บริการ">ศูนย์บริการ</MenuItem>
            </Select>
          </FormControl>

          <TextField
              label="ชื่ออู่ซ่อม"
              name="service_center_name"
              value={formData.service_center_name}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />

          <TextField
              label="ที่อยู่อู่ซ่อม"
              name="address"
              value={formData.address}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          <TextField
              label="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          <TextField
              label="เวลาเปิด-ปิด"
              name="business_hours"
              value={formData.business_hours}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
          <TextField
              label="เบอร์โทรศัพท์"
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
       
           
          </DialogContent>
          <DialogActions>
            <button
              onClick={handleClose}
              className="bg-gray-500 text-white hover:bg-gray-600 px-4 py-2 rounded-md"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white hover:bg-blue-600 px-4 py-2 rounded-md"
            >
              บันทึก
            </button>
          </DialogActions>
        </Dialog>
      </div>
    </ThemeProvider>
  );
}
