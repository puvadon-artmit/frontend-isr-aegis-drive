"use client"
import React, { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2"; 
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  TextField,
} from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";
import Image from "next/image";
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

export default function Create_review() {
  const [open, setOpen] = useState(false);
  const [name_user, setNameUser] = useState("");
  const [review_text, setReview_text] = useState("");
  const [rating, setRating] = useState("");
  const [profile, setProfile] = useState<File | null>(null);
  const [convertedImage, setConvertedImage] = useState<File | null>(null); 

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setProfile(file);

      const reader = new FileReader();
      reader.onload = async (e) => {
        const img: HTMLImageElement = new window.Image();
        img.src = e.target?.result as string;

        img.onload = async () => {
          const canvas = document.createElement("canvas");
          const ctx = canvas.getContext("2d");
          if (ctx) {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);
            canvas.toBlob((blob) => {
              if (blob) {
                const webpFile = new File(
                  [blob],
                  file.name.replace(/\.[^/.]+$/, "") + ".webp",
                  {
                    type: "image/webp",
                  }
                );
                setConvertedImage(webpFile);
              }
            }, "image/webp");
          }
        };
      };
      reader.readAsDataURL(file);
    }
  };


  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("name_user", name_user);
    formData.append("review_text", review_text);
    formData.append("rating", rating);
    if (convertedImage) {
      formData.append("profile", convertedImage); 
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}review/create-review`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.status === 201) {
        Swal.fire({
          title: "สำเร็จ!",
          text: "รีวิวถูกเพิ่มเรียบร้อยแล้ว",
          icon: "success",
          confirmButtonText: "ตกลง",
        }).then(() => {
          window.location.reload();
        });

        setOpen(false); 
        setNameUser("");
        setReview_text("");
        setRating("");
        setProfile(null);
        setConvertedImage(null); 
      }
    } catch (error) {
      console.error("Error creating article:", error);
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text: "ไม่สามารถเพิ่มรีวิวได้ กรุณาลองใหม่อีกครั้ง",
        icon: "error",
        confirmButtonText: "ตกลง",
      });
    }
  };

  return (
    <ThemeProvider theme={theme}>
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-gray-50 bg-[#02345d] border border-gray-300 focus:outline-none hover:bg-blue-800 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm h-12 px-5 py-2.5 me-2 mb-2"
      >
        เพิ่มรีวิว
      </button>

      <Dialog open={open} onClose={() => setOpen(false)}>
      <h1 className='text-xl mt-2 text-center'>เพิ่มรีวิว</h1>
        <DialogContent>
        <h1 className='text-lg text-center'>กรุณากรอกข้อมูลเพื่อเพิ่มรีวิวใหม่</h1>
          <form onSubmit={handleSubmit}>
            <TextField
              autoFocus
              margin="dense"
              label="ชื่อรีวิว"
              type="text"
              fullWidth
              value={name_user}
              onChange={(e) => setNameUser(e.target.value)}
              required
            />
            <TextField
              autoFocus
              margin="dense"
              label="คะแนน"
              type="number"
              fullWidth
              value={review_text}
              onChange={(e) => setReview_text(e.target.value)}
              required
            />
            <TextField
              autoFocus
              margin="dense"
              label="เนื้อหารีวิว"
              type="text"
              fullWidth
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              required
            />

            <div>
            {profile && (
              <div className="mt-4 flex justify-center">
                <Image
                  src={URL.createObjectURL(profile)}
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
                  onChange={handleImageChange}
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
          </form>
        </DialogContent>
        <DialogActions>
        <button onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
          ยกเลิก
        </button>
        <button onClick={handleSubmit} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
          เพิ่ม
        </button>

        </DialogActions>
      </Dialog>
    </div>
    </ThemeProvider>
  );
}
