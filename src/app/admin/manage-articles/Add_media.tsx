"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
} from "@mui/material";
import Image from "next/image";
import UploadIcon from "@mui/icons-material/Upload";

export default function Add_media() {
  const [open, setOpen] = useState(false);
  const [MediaContentImage, setMediaContentImage] = useState<File | null>(null);
  const [convertedImage, setConvertedImage] = useState<File | null>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const file = event.target.files[0];
      setMediaContentImage(file);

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
    if (convertedImage) {
      formData.append("MediaContentImage", convertedImage);
    }
    formData.append("ContentType", "ContentArticle");

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}media-content/create-media-content`,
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
          text: "รูปบทความคอนเทนต์ถูกเพิ่มเรียบร้อยแล้ว",
          icon: "success",
          confirmButtonText: "ตกลง",
        }).then(() => {
          window.location.reload();
        });

        setOpen(false);
        setMediaContentImage(null);
        setConvertedImage(null);
      }
    } catch (error) {
      console.error("Error creating article:", error);
      Swal.fire({
        title: "เกิดข้อผิดพลาด!",
        text: "ไม่สามารถเพิ่มรูปบทความคอนเทนต์ได้ กรุณาลองใหม่อีกครั้ง",
        icon: "error",
        confirmButtonText: "ตกลง",
      });
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-gray-50 bg-[#00345c] border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-full text-sm px-5 py-2.5 me-2 mb-2"
      >
        เพิ่มรูปคอนเทนต์
      </button>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <h1 className="text-center text-black mt-4 text-xl">
          เพิ่มรูปบทความคอนเทนต์
        </h1>
        <DialogContent className="p-16">
          <form onSubmit={handleSubmit}>
            <div className="flex justify-center w-full mt-4">
              <label htmlFor="file-upload" className="block cursor-pointer">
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

            {/* แสดงตัวอย่างรูปที่เลือก */}
            {MediaContentImage && (
              <div className="mt-4 flex justify-center">
                <Image
                  src={URL.createObjectURL(MediaContentImage)}
                  alt="Preview"
                  width={300}
                  height={300}
                  className="object-contain border-2 border-gray-300 rounded-lg"
                />
              </div>
            )}
          </form>
        </DialogContent>

        <DialogActions>
          <div className="flex justify-center w-full mt-4">
            <button
              onClick={() => setOpen(false)}
              className="text-gray-50 bg-red-500 hover:bg-red-600 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 focus:outline-none"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSubmit}
              className="text-gray-50 bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 mr-2 mb-2 focus:outline-none"
            >
              เพิ่ม
            </button>
          </div>
        </DialogActions>
      </Dialog>
    </div>
  );
}
