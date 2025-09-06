"use client";
import React, { useState, useEffect } from "react";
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
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import Image from "next/image";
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

export default function AddArticle() {
  const [open, setOpen] = useState(false);
  const [articleName, setArticleName] = useState("");
  const [articleType, setArticleType] = useState("");
  const [articleImage, setArticleImage] = useState<File | null>(null);
  const [convertedImage, setConvertedImage] = useState<File | null>(null);
  const [articleTypes, setArticleTypes] = useState<string[]>([]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setArticleImage(file);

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

  useEffect(() => {
    const fetchArticleTypes = async () => {
      try {
        const response = await axios.get(
          `${process.env.NEXT_PUBLIC_API_URL}article/get-article-list`
        );
        if (response.data.status === "success") {
          setArticleTypes(response.data.ArticleType);
        }
      } catch (error) {
        console.error("Error fetching article types:", error);
      }
    };
    fetchArticleTypes();
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    const formData = new FormData();
    formData.append("ArticleName", articleName);
    formData.append("ArticleType", articleType);
    if (convertedImage) {
      formData.append("ArticleImage", convertedImage); // ใช้ภาพที่แปลงแล้ว
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}article/create-article`,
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
          text: "บทความถูกเพิ่มเรียบร้อยแล้ว",
          icon: "success",
          confirmButtonText: "ตกลง",
        }).then(() => {
          window.location.reload();
        });

        setOpen(false); // ปิด Dialog
        setArticleName("");
        setArticleType("");
        setArticleImage(null);
        setConvertedImage(null); // รีเซ็ตภาพที่แปลงแล้ว
      }
    } catch (error) {
      console.error("Error creating article:", error);
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text: "ไม่สามารถเพิ่มบทความได้ กรุณาลองใหม่อีกครั้ง",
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
          className="text-gray-50 bg-[#00345c] border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
        >
          เพิ่มบทความ
        </button>

        <Dialog open={open} onClose={() => setOpen(false)}>
          <DialogTitle>เพิ่มบทความ</DialogTitle>
          <DialogContent className="w-[500px]">
            <DialogContentText>
              กรุณากรอกข้อมูลเพื่อเพิ่มบทความใหม่
            </DialogContentText>
            <form onSubmit={handleSubmit}>
              <TextField
                autoFocus
                margin="dense"
                label="ชื่อบทความ"
                type="text"
                fullWidth
                value={articleName}
                onChange={(e) => setArticleName(e.target.value)}
                required
              />

              <FormControl fullWidth margin="dense">
                <InputLabel>ประเภทบทความ</InputLabel>
                <Select
                  value={articleType}
                  onChange={(e) => setArticleType(e.target.value)}
                  required
                >
                  {articleTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <div>
                {articleImage && (
                  <div className="mt-4 flex justify-center">
                    <Image
                      src={URL.createObjectURL(articleImage)}
                      alt="Preview"
                      width={100}
                      height={100}
                      className="object-contain border-2 h-24 w-24 border-gray-300 rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ marginTop: "16px", marginBottom: "16px" }}
            /> */}

              <div className="flex justify-center mt-4 mb-2">
                <label
                  htmlFor="file-upload"
                  className="block cursor-pointer mt-2"
                >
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
              </div>
            </form>
          </DialogContent>
          <DialogActions>
            <div className="mr-40 p-2">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mr-1 text-white bg-red-600 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
              >
                ยกเลิก
              </button>

              <button
                type="button"
                onClick={handleSubmit}
                className="text-white bg-blue-500 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
              >
                บันทึก
              </button>
            </div>
          </DialogActions>
        </Dialog>
      </div>
    </ThemeProvider>
  );
}
