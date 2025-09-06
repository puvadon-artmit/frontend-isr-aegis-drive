"use client";
import React, { useEffect, useState } from 'react';
import { MaterialReactTable } from 'material-react-table';
import axios from 'axios';
import Image from "next/image";
import Create_review from './Create_review';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';
import Swal from 'sweetalert2';
import Excel from "../../image/admain/excel.png"
import UploadIcon from "@mui/icons-material/Upload";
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
  const [selectedFile, setSelectedFile] = useState<File | null>(null); 

  const fetchData = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}review/get-review-admin`);
      setData(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);


  const handleEdit = (rowData: any) => {
    setEditData(rowData); 
    setOpenEditDialog(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const convertImageToWebP = async (file: File): Promise<File | null> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
  
      reader.onload = async (event: ProgressEvent<FileReader>) => {
        const img = new window.Image(); // ใช้ window.Image
        img.src = event.target?.result as string;
  
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0);
  
          canvas.toBlob((blob) => {
            if (blob) {
              const webpFile = new File([blob], `${file.name}.webp`, { type: 'image/webp' });
              resolve(webpFile);
            } else {
              reject(new Error("Blob creation failed."));
            }
          }, 'image/webp');
        };   
      };
  
      reader.onerror = (error: ProgressEvent<FileReader>) => {
        reject(error);
      };
  
      reader.readAsDataURL(file);
    });
  };

  const handleSave = async (dataToSave: any) => {
    setOpenEditDialog(false);
    const result = await Swal.fire({
      title: 'คุณยืนยันที่จะแก้ไขใช่ไหม?',
      text: "ข้อมูลที่คุณแก้ไขจะถูกบันทึกใหม่",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'ใช่, แก้ไข',
      cancelButtonText: 'ยกเลิก',
    });
  
    if (result.isConfirmed) {
      const formData = new FormData();
      formData.append("name_user", dataToSave.name_user); 
      formData.append("status", dataToSave.status); 
      formData.append("review_text", dataToSave.review_text); 
      formData.append("rating", dataToSave.rating);
    
      if (selectedFile) {
        const webpImage = await convertImageToWebP(selectedFile);
        if (webpImage) {
          formData.append("profile", webpImage); 
        }
      }
    
      try {
        await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}review/update-review/${dataToSave.review_id}`,
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );
        setSelectedFile(null);
        fetchData();
        Swal.fire('สำเร็จ!', 'ข้อมูลถูกอัปเดตเรียบร้อยแล้ว.', 'success');
      } catch (error) {
        console.error("Error updating data:", error);
        Swal.fire('เกิดข้อผิดพลาด', 'ไม่สามารถอัปเดตข้อมูลได้', 'error');
      }
    }
  };

  const columns = [
    {
      header: "โปรไฟล์",
      Cell: ({ row }: { row: { original: { profile: string } } }) => (
        <Image
          src={row.original.profile}
          alt="โปรไฟล์"
          width={50}
          height={50}
          layout="intrinsic"
          className="rounded-lg"
        />
      ),
    },
    {
      header: 'คะแนน',
      accessorKey: 'rating',
    },
    {
      header: 'ชื่อผู้ใช้รีวิว',
      accessorKey: 'name_user',
    },
    {
      header: 'เนื้อหารีวิว',
      accessorKey: 'review_text',
    },
    {
      header: 'รีวิวเมื่อ',
      accessorKey: 'createdAt',
    },
    {
      header: 'สถานะ',
      accessorKey: 'status',
      accessorFn: (row:any) => {
        return row.status === 'Activate' ? 'เปิดการใช้งาน' : row.status === 'Disable' ? 'ปิดใช้งาน' : 'ไม่ทราบสถานะ';
      },
    },
    {
      header: 'แก้ไข',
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
      header: 'การใช้งาน',
      Cell: ({ row }: any) => (
        <button
          className={`px-4 py-2 rounded-md text-white 
            ${row.original.status === "Disable" ? "bg-blue-500 hover:bg-blue-600" : "bg-red-500 hover:bg-red-600"}`}
          onClick={() => handleSave({ 
            ...row.original, 
            status: row.original.status === "Disable" ? "Activate" : "Disable" 
          })}
        >
          {row.original.status === "Disable" ? "เปิดการใช้งาน" : "ปิดการใช้งาน"}
        </button>
      ),
    },
  ];

  return (
    <ThemeProvider theme={theme}>
    <div>
      <h1 className='text-center text-xl text-black mb-4'>รีวิวจากผู้ใช้</h1>
      <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded mb-6" />
      <div className='flex justify-end'>
      <Create_review />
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

      </div>
     
      <MaterialReactTable
        columns={columns}
        data={data}
        enableSorting={true}
        enablePagination={true}
      />

      {/* Popup แก้ไขข้อมูล */}
      <Dialog open={openEditDialog} onClose={() => setOpenEditDialog(false)}>
        <h1 className='text-xl mt-2 text-center'>แก้ไขรีวิว</h1>
        <DialogContent>
          <TextField
            label="ชื่อผู้ใช้"
            value={editData?.name_user || ""}
            onChange={(e) => setEditData({ ...editData, name_user: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="เนื้อหารีวิว"
            value={editData?.review_text || ""}
            onChange={(e) => setEditData({ ...editData, review_text: e.target.value })}
            fullWidth
            margin="normal"
          />
          <TextField
            label="คะแนน"
            type="number"
            value={editData?.rating || ""}
            onChange={(e) => setEditData({ ...editData, rating: e.target.value })}
            fullWidth
            margin="normal"
          />

          <div>
            {selectedFile && (
              <div className="mt-4 flex justify-center">
                <Image
                  src={URL.createObjectURL(selectedFile)}
                  alt="Preview"
                  width={100}
                  height={100}
                  className="object-contain border-2 h-24 w-24 border-gray-300 rounded-lg"
                />
              </div>
            )}
            </div>

            <label htmlFor="file-upload" className="block cursor-pointer mt-2">
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Button
                  component="span"
                  variant="contained"
                  color="inherit"
                  startIcon={<UploadIcon />}
                  className="font-medium rounded-lg text-sm px-5 py-2.5"
                >
                  upload
                </Button>
              </label>
          {/* <input
            type="file"
            onChange={handleFileChange}
            className="mt-2"
          /> */}
        </DialogContent>
        <DialogActions>
        <button onClick={() => setOpenEditDialog(false)} className="px-4 py-2 text-base bg-gray-500 text-white rounded-md hover:bg-gray-600">
          ยกเลิก
        </button>
        <button onClick={() => handleSave(editData)} className="px-4 py-2 text-base bg-blue-500 text-white rounded-md hover:bg-blue-600">
          บันทึก
        </button>

        </DialogActions>
      </Dialog>
    </div>
    </ThemeProvider>
  );
}