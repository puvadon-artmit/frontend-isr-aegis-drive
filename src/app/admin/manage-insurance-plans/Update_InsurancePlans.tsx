import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
  Grid
} from "@mui/material";
import axios from "axios";
import Swal from "sweetalert2";

interface UpdateInsurancePlansProps {
  planId: string;
}

export default function Update_InsurancePlans({
  planId,
}: UpdateInsurancePlansProps) {
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [price, setPrice] = useState<number | null>(null);

  // ฟังก์ชันในการเปิด Dialog
  const handleClickOpen = () => {
    setOpen(true);
  };

  // ฟังก์ชันในการปิด Dialog
  const handleClose = () => {
    setOpen(false);
  };

  // ฟังก์ชันในการดึงข้อมูลแผนประกันจาก API
  useEffect(() => {
    const fetchInsurancePlan = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/get-plan-by-id?plan_id=${planId}`
        );
        const { price, level } = response.data;
        setCompany(response.data.company || ""); // แสดงชื่อบริษัท
        setPrice(price); // แสดงราคา
      } catch (error) {
        console.error("Error fetching plan details:", error);
        alert("เกิดข้อผิดพลาดในการดึงข้อมูลแผนประกัน");
      }
    };

    if (planId) {
      fetchInsurancePlan();
    }
  }, [planId]); 


  const handleSubmit = async () => {
    handleClose();
    const result = await Swal.fire({
      title: "คุณแน่ใจหรือไม่?",
      text: "คุณต้องการอัปเดตแผนประกันนี้หรือไม่?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ใช่, อัปเดตแผนประกัน",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/update-plan/${planId}`,
          {
            company,
            price,
          }
        );
        if (response.data.message === "Plan updated successfully") {
          Swal.fire("สำเร็จ!", "อัปเดตแผนประกันสำเร็จ", "success");
        }
      } catch (error) {
        console.error("Error updating plan:", error);
        Swal.fire("เกิดข้อผิดพลาด!", "เกิดข้อผิดพลาดในการอัปเดตแผนประกัน", "error");
      }
    }
  };

  return (
    <div>
      <button
        onClick={handleClickOpen}
        className="px-3 py-1 bg-[#fbd52c] hover:bg-[#fbb62c] text-sm h-10 mt-2 rounded-full text-black"
      >
        แก้ไขแผนประกัน
      </button>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="md"
      >
        <DialogTitle>อัปเดตแผนประกัน</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            {/* ช่องกรอกชื่อบริษัท */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="ชื่อบริษัท"
                fullWidth
                variant="outlined"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                margin="normal"
              />
            </Grid>
            
            {/* ช่องกรอกราคา */}
            <Grid item xs={12} sm={6}>
              <TextField
                label="ราคา"
                fullWidth
                variant="outlined"
                type="number"
                value={price || ""}
                onChange={(e) => setPrice(Number(e.target.value))}
                margin="normal"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <div className="flex justify-center gap-2 mt-4">
            <button
              onClick={handleClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition duration-200"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition duration-200"
            >
              บันทึก
            </button>
          </div>
        </DialogActions>
      </Dialog>
    </div>
  );
}
