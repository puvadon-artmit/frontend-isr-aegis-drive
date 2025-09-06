"use client";
import React, { useEffect, useState } from "react";
import { MaterialReactTable, MRT_Cell } from "material-react-table";
import axios from "axios";
import { Kanit } from "next/font/google";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
} from "@mui/material";
import Swal from "sweetalert2";
import Image from "next/image";
import Excel from "../../image/admain/excel.png";
import { usePermissionGuard } from "../hooks/PermissionGuard"; 
import LoadingPage from "../permission/LoadingPage";
import { usePermissions } from "../permission/Permission";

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
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [firstname, setFirstname] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { hasMenuUser } = usePermissions();

  const [newUser, setNewUser] = useState({
    username: "",
    password: "",
    firstname: "",
    lastname: "",
    email: "",
    status: "Active",
  });

  const fetchData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}user/get-all-user`,
        {
          withCredentials: true,  
        }
      );
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDialogOpen = (user: any) => {
    setSelectedUser(user);
    setFirstname(user.firstname || "");
    setOpenDialog(true);
  };


  const handleAddButtonClick = () => {
    setIsDialogOpen(true);  
  };
  
  const handleCloseDialog = () => {
    setIsDialogOpen(false);  
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setFirstname("");
  };

  usePermissionGuard(hasMenuUser, "/admin/dashboard");
  if (hasMenuUser === null) {
    return (
      <LoadingPage/>
    );
  }
 
  const handleUpdateUser = async () => {
    setOpenDialog(false);
    if (!selectedUser) return;
    const result = await Swal.fire({
      title: "คุณแน่ใจที่จะอัปเดตชื่อผู้ใช้นี้?",
      text: `ชื่อใหม่: ${firstname}`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "ยืนยัน",
      cancelButtonText: "ยกเลิก",
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}user/update-user/${selectedUser.user_id}`,
          {
            firstname,
          }
        );
        fetchData();
        Swal.fire("สำเร็จ!", "อัปเดตข้อมูลผู้ใช้แล้วแล้ว.", "success");
      } catch (error) {
        console.error("Error updating user:", error);
        Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถอัปเดตข้อมูลได้.", "error");
      }
    }
  };

  const handleStatusUpdate = async (rowData: any) => {
    const newStatus = rowData.status === "Disable" ? "Activate" : "Disable"; 

    const result = await Swal.fire({
      title: `คุณต้องการเปลี่ยนสถานะนี้เป็น ${newStatus} หรือไม่?`,
      text: `คุณต้องการอัพเดทสถานะของ ${rowData.username} หรือไม่?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: `ใช่, เปลี่ยนเป็น ${newStatus}`,
      cancelButtonText: "ยกเลิก",
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}user/update-user/${rowData.user_id}`,
          { status: newStatus }
        );

        if (response.data.message === "User updated successfully") {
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

  const handleAddUser = async () => {
    setIsDialogOpen(false);
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}user/create-user`,
        {
          username: newUser.username,
          password: newUser.password,
          firstname: newUser.firstname,
          lastname: newUser.lastname,
          email: newUser.email,
          status: newUser.status,
        }
      );
      fetchData(); 
      Swal.fire("สำเร็จ!", "เพิ่มผู้ใช้ใหม่แล้ว.", "success");
      setNewUser({
        username: "",
        password: "",
        firstname: "",
        lastname: "",
        email: "",
        status: "active",
      }); 
    } catch (error) {
      console.error("Error adding user:", error);
      Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถเพิ่มผู้ใช้ได้.", "error");
    }
  };

  const columns = [
    {
      header: "firstname",
      accessorKey: "firstname",
    },
    {
      header: "lastname",
      accessorKey: "lastname",
    },
    {
      header: "username",
      accessorKey: "username",
    },
    {
      header: "email",
      accessorKey: "email",
    },
    {
      header: "สถานะ",
      accessorKey: "status",
      Cell: ({ cell }: { cell: MRT_Cell<any, any> }) => {
        return cell.getValue() === "Activate" ? "เปิดใช้งาน" : "ปิดใช้งาน";
      },
    },
    {
      header: "Action",
      accessorKey: "action",
      Cell: ({ row }: { row: any }) => (
        <button
          className="px-4 py-2 rounded-md text-white bg-yellow-500 hover:bg-yellow-700"
          onClick={() => handleDialogOpen(row.original)}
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
      <div>
        <h1 className="text-center text-xl text-black mb-4">จัดการผู้ใช้</h1>
        <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6" />

       
        <div className="flex justify-end mb-2">

        <button
        type="button"
        className="flex items-center text-gray-50 bg-[#258834] border border-gray-300 focus:outline-none hover:bg-green-800 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
      >
        <Image
          src={Excel}
          alt="โปรไฟล์"
          width={50}
          height={50}
          layout="intrinsic"
          className="rounded-lg mr-2 h-6 w-6"
        />
        export excel
      </button>

        <button onClick={handleAddButtonClick} className="bg-[#02345d] text-white rounded-full hover:bg-blue-800 text-sm px-5 py-2.5 me-2 mb-2">เพิ่มผู้ใช้งาน</button>
    </div>

        <MaterialReactTable
          columns={columns}
          data={data}
          enableSorting={true}
          enablePagination={true}
        />

        {/* Dialog สำหรับการแก้ไขชื่อผู้ใช้ */}
        <Dialog open={openDialog} onClose={handleDialogClose}>
          <DialogTitle>แก้ไขชื่อผู้ใช้</DialogTitle>
          <DialogContent>
            <TextField
              label="ชื่อ"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <button
                onClick={handleDialogClose}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleUpdateUser}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                อัปเดต
              </button>
          </DialogActions>
        </Dialog>

        {/* Dialog สำหรับการเพิ่มผู้ใช้ */}
        <Dialog
          open={isDialogOpen}
          onClose={handleCloseDialog}
        >
          <DialogTitle>เพิ่มผู้ใช้ใหม่</DialogTitle>
          <DialogContent>
            <TextField
              label="ชื่อผู้ใช้"
              className="mt-2"
              value={newUser.username}
              onChange={(e) =>
                setNewUser({ ...newUser, username: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="รหัสผ่าน"
              type="password"
              value={newUser.password}
              className="mt-2"
              onChange={(e) =>
                setNewUser({ ...newUser, password: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="ชื่อ"
              className="mt-2"
              value={newUser.firstname}
              onChange={(e) =>
                setNewUser({ ...newUser, firstname: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="นามสกุล"
              className="mt-2"
              value={newUser.lastname}
              onChange={(e) =>
                setNewUser({ ...newUser, lastname: e.target.value })
              }
              fullWidth
            />
            <TextField
              label="อีเมล์"
              className="mt-2"
              value={newUser.email}
              onChange={(e) =>
                setNewUser({ ...newUser, email: e.target.value })
              }
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <div className="mr-4 space-x-2">
              <button
                onClick={handleCloseDialog}
                className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleAddUser}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                เพิ่มผู้ใช้
              </button>
            </div>
          </DialogActions>
        </Dialog>
      </div>
    </ThemeProvider>
  );
}
