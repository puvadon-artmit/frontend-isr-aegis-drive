"use client";
import React, { useEffect, useState } from "react";
import { MaterialReactTable, MRT_Cell } from "material-react-table";
import axios from "axios";
import Image from "next/image";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
} from "@mui/material";
import Swal from "sweetalert2";
import Excel from "../../image/admain/excel.png";
import AddQuestion from "./Add_Question";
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

export default function Content() {
  const [data, setData] = useState<any[]>([]);
  const [editData, setEditData] = useState<any>(null);
  const [openEditDialog, setOpenEditDialog] = useState(false);

  const [selectedTypeQuestion, setSelectedTypeQuestion] = useState<string>("");
  const [selectedPanel, setSelectedPanel] = useState<string>("");

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}question/get-all-admin`,
        {withCredentials: true,}
      );
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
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
          `${process.env.NEXT_PUBLIC_API_URL}question/update-question/${rowData.question_id}`,
          { status: newStatus },  {withCredentials: true,}
        );

        if (response.data.message === "Plan updated successfully") {
          Swal.fire(
            "สำเร็จ",
            `สถานะถูกเปลี่ยนเป็น ${newStatus} แล้ว`,
            "success"
          );
          fetchData();
        }
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการอัพเดทสถานะ:", error);
        Swal.fire("เกิดข้อผิดพลาด", "ไม่สามารถอัพเดทสถานะได้", "error");
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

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
          `${process.env.NEXT_PUBLIC_API_URL}question/update-question/${editData.question_id}`,
          editData,  {withCredentials: true,}
        );
        if (response.data.message === "Plan updated successfully") {
          Swal.fire("สำเร็จ", "อัพเดทข้อมูลเรียบร้อยแล้ว", "success");
          fetchData();
        }
      } catch (error) {
        console.error("เกิดข้อผิดพลาดในการอัพเดทข้อมูล:", error);
        Swal.fire("เกิดข้อผิดพลาด", "ไม่สามารถอัพเดทข้อมูลได้", "error");
      }
    }
  };

  // Columns for the Material React Table
  const columns = [
    {
      header: "summary",
      accessorKey: "summary",
    },
    {
      header: "detail",
      accessorKey: "detail",
    },
    {
      header: "type_question",
      accessorKey: "type_question",
    },
    {
      header: "สถานะ",
      accessorKey: "status",
      Cell: ({ cell }: { cell: MRT_Cell<any, any> }) => {
        return cell.getValue() === "Activate" ? "เปิดใช้งาน" : "ปิดใช้งาน";
      },
    },
    {
      header: "ผู้สร้าง",
      accessorKey: "user_create",
    },
    {
      header: "สร้างเมื่อ",
      accessorKey: "created_at",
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
          } focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2`}
        >
          {row.original.status === "Disable" ? "เปิดการใช้งาน" : "ปิดการใช้งาน"}
        </button>
      ),
    },
  ];

  const filteredData = data.filter((item) => {
    return (
      (selectedTypeQuestion
        ? item.type_question === selectedTypeQuestion
        : true) && (selectedPanel ? item.panel === selectedPanel : true)
    );
  });

  return (
    <ThemeProvider theme={theme}>
      <div>
        <h1 className="text-center text-xl text-black mb-4">คำถามที่พบบ่อย</h1>
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-300 border-0 rounded mb-6" />

        {/* Add Question and Excel Export */}
        <div className="flex justify-end space-x-2 mb-2">
          <FormControl
            fullWidth
            margin="normal"
            sx={{ maxWidth: "180px", width: "100%", marginTop: "12px" }}
            size="small"
          >
            <InputLabel>ประเภทคำถาม</InputLabel>
            <Select
              label="ประเภทคำถาม"
              value={selectedTypeQuestion}
              onChange={(e) => setSelectedTypeQuestion(e.target.value)}
            >
              <MenuItem value="">ทุกประเภท</MenuItem>
              <MenuItem value="ซื้อประกัน ISR">ซื้อประกัน ISR</MenuItem>
              <MenuItem value="ซื้อประกันรถยนต์">ซื้อประกันรถยนต์</MenuItem>
              <MenuItem value="ซื้อประกันรถ EV">ซื้อประกันรถ EV</MenuItem>
              <MenuItem value="ซื้อประกันรถตู้">ซื้อประกันรถตู้</MenuItem>
            </Select>
          </FormControl>

          <FormControl
            fullWidth
            margin="normal"
            sx={{ maxWidth: "180px", width: "100%", marginTop: "12px" }}
            size="small"
          >
            <InputLabel>Panel</InputLabel>
            <Select
              label="Panel"
              value={selectedPanel}
              onChange={(e) => setSelectedPanel(e.target.value)}
            >
              <MenuItem value="">ทุก Panel</MenuItem>
              {Array.from({ length: 20 }, (_, index) => (
                <MenuItem key={index} value={`panel${index + 1}`}>
                  Panel {index + 1}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <div className="mt-2">
            <AddQuestion />
          </div>

          <div className="mt-2">
            <button
              type="button"
              className="flex items-center text-gray-50 bg-[#258834] border border-gray-300 focus:outline-none hover:bg-green-800 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm px-5 py-2.5"
            >
              <Image
                src={Excel}
                alt="โปรไฟล์"
                width={50}
                height={50}
                className="rounded-lg mr-2 h-6 w-6"
              />
              export excel
            </button>
          </div>
        </div>

        {/* Table to display the data */}
        <MaterialReactTable
          columns={columns}
          data={filteredData}
          enableSorting={true}
          enablePagination={true}
        />

        {/* Edit Dialog */}
        <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
          <DialogContent>
            <h2 className="text-lg mb-4">แก้ไขคำถาม</h2>
            <TextField
              fullWidth
              label="Summary"
              value={editData?.summary || ""}
              onChange={(e) =>
                setEditData({ ...editData, summary: e.target.value })
              }
              margin="normal"
            />
            <TextField
              fullWidth
              label="Detail"
              value={editData?.detail || ""}
              onChange={(e) =>
                setEditData({ ...editData, detail: e.target.value })
              }
              margin="normal"
            />


           <FormControl fullWidth margin="normal">
              <InputLabel>ประเภทคำถาม</InputLabel>
              <Select
                label="ประเภทคำถาม"
                name="type_question"
                value={editData?.type_question || ""}
                onChange={(e) =>
                  setEditData({ ...editData, type_question: e.target.value })
                }
              >
                <MenuItem value="ซื้อประกัน ISR">ซื้อประกัน ISR</MenuItem>
                <MenuItem value="ซื้อประกันรถยนต์">ซื้อประกันรถยนต์</MenuItem>
                <MenuItem value="ซื้อประกันรถ EV">ซื้อประกันรถ EV</MenuItem>
                <MenuItem value="ซื้อประกันรถตู้">ซื้อประกันรถตู้</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth margin="normal">
              <InputLabel>Panel</InputLabel>
              <Select
                label="Panel"
                name="panel"
                value={editData?.panel || ""}
                onChange={(e) =>
                  setEditData({ ...editData, panel: e.target.value })
                }
              >
                {Array.from({ length: 20 }, (_, index) => (
                  <MenuItem key={index} value={`panel${index + 1}`}>
                    {`Panel ${index + 1}`}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            {/* Add more fields if needed */}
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
      </div>
    </ThemeProvider>
  );
}
