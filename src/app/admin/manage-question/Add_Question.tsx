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

export default function AddQuestion() {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    panel: "",
    summary: "",
    detail: "",
    type_question: "",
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
      title: "ยืนยันการเพิ่มคำถาม?",
      text: "คุณต้องการเพิ่มคำถามนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.post(
          `${process.env.NEXT_PUBLIC_API_URL}question/create-question`,
          formData
        );
        if (response.data.message === "Question plan created successfully") {
          Swal.fire("สำเร็จ!", "เพิ่มคำถามสำเร็จ!", "success");
          window.location.reload();
        }
      } catch (error) {
        console.error("Error:", error);
        Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถเพิ่มข้อมูลได้", "error");
      }
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <div>
        <button onClick={handleClickOpen}  type="button" className="font-medium rounded-full text-sm px-5 py-[13px] me-2 mb-2 text-white bg-[#02345d] hover:bg-blue-800 focus:outline-none">
        เพิ่มคำถาม
        </button>

        <Dialog open={open} onClose={handleClose}>
          <DialogTitle sx={{ fontFamily: kanit.style.fontFamily }}>
            เพิ่มคำถาม
          </DialogTitle>
          <DialogContent>
            <FormControl fullWidth margin="normal">
              <InputLabel>Panel</InputLabel>
              <Select
                label="Panel"
                name="panel"
                value={formData.panel}
                onChange={handleChange}
              >
                {/* สร้างรายการ Panel ตั้งแต่ panel1 ถึง panel20 */}
                {Array.from({ length: 20 }, (_, index) => (
                  <MenuItem key={index} value={`panel${index + 1}`}>
                    {`Panel ${index + 1}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
              <InputLabel>ประเภทคำถาม</InputLabel>
              <Select
                label="ประเภทคำถาม"
                name="type_question"
                value={formData.type_question}
                onChange={handleChange}
              >
                <MenuItem value="ซื้อประกัน ISR">ซื้อประกัน ISR</MenuItem>
                <MenuItem value="ซื้อประกันรถยนต์">ซื้อประกันรถยนต์</MenuItem>
                <MenuItem value="ซื้อประกันรถ EV">ซื้อประกันรถ EV</MenuItem>
                <MenuItem value="ซื้อประกันรถตู้">ซื้อประกันรถตู้</MenuItem>
              </Select>
            </FormControl>

            <TextField
              label="สรุป"
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              fullWidth
              margin="normal"
            />
            <TextField
              label="รายละเอียด"
              name="detail"
              value={formData.detail}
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
