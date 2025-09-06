"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Grid,
  TextField,
  Dialog,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import UploadIcon from "@mui/icons-material/Upload";
import Image from "next/image";
import Swal from "sweetalert2";
import Add_article from "./Add_article";
import Modal_Content from "./Modal_Content";
import { MaterialReactTable } from "material-react-table";
import Add_media from "../Add_media";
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
  const [articles, setArticles] = useState<Article[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>("");

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [articleName, setArticleName] = useState<string>("");
  const [articleType, setArticleType] = useState<string>("");
  const [articleContent, setArticleContent] = useState<string>("");
  const [articleImage, setArticleImage] = useState<File | null>(null);
  const [articleTypes, setArticleTypes] = useState<string[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);

  // Fetch articles function
  const fetchArticles = async () => {
    try {
      const response = await axios.get<Article[]>(
        `${process.env.NEXT_PUBLIC_API_URL}article/get-by-type-admin`
      );
      const filteredArticles = response.data.filter(
        (article) => article.ArticleType === "เรื่องรถน่ารู้"
      );
      setArticles(filteredArticles);
      setFilteredArticles(filteredArticles);
    } catch (error) {
      console.error("Error fetching articles:", error);
    }
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const date = event.target.value;
    setSelectedDate(date);

    // กรองข้อมูลบทความตามวันที่ที่เลือก
    const filteredData = articles.filter((article) => {
      const articleDate = new Date(article.CreatedAt);
      const selectedYearMonth = date.split("-");
      return (
        articleDate.getFullYear() === parseInt(selectedYearMonth[0]) &&
        articleDate.getMonth() + 1 === parseInt(selectedYearMonth[1])
      );
    });
    setFilteredArticles(filteredData); // ตั้งค่า filteredArticles ตามวันที่
  };

  const handleToggleStatus = async (
    articleID: string,
    currentStatus: string
  ) => {
    const isDisable = currentStatus === "Disable";

    const result = await Swal.fire({
      title: isDisable ? "ยืนยันการเปิดการใช้งาน?" : "ยืนยันการปิดการใช้งาน?",
      text: isDisable
        ? "คุณแน่ใจหรือว่าต้องการปิดการใช้บทความนี้?"
        : "คุณแน่ใจหรือว่าต้องการเปิดการใช้บทความนี้?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: isDisable
        ? "ใช่, เปิดการใช้งานเลย!"
        : "ใช่, ปิดการใช้งานเลย!",
      cancelButtonText: "ยกเลิก",
    });

    // ตรวจสอบการตอบกลับจากผู้ใช้
    if (result.isConfirmed) {
      const formData = new FormData();
      formData.append("Status", isDisable ? "Activate" : "Disable");

      try {
        const response = await axios.patch(
          `${process.env.NEXT_PUBLIC_API_URL}article/update-articles/${articleID}`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );

        if (response.status === 200) {
          // รีเฟรชข้อมูลหลังจากเปลี่ยนสถานะบทความ
          fetchArticles(); // Call fetchArticles here
        }
      } catch (error) {
        console.error("Error toggling article status:", error);
      }
    }
  };

  const handleEdit = async (articleID: string) => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}article/get-by-id/${articleID}`
      );
      if (!response.ok) {
        throw new Error(`Error fetching article: ${response.statusText}`);
      }
      const data = await response.json();
      setSelectedArticle(data);
      setArticleName(data.ArticleName);
      setArticleType(data.ArticleType);
      setArticleContent(data.Contents.join("\n"));
      setArticleImage(null);
      setOpenModal(true);
    } catch (error) {
      console.error("Error fetching article:", error);
    }
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedArticle(null);
    setArticleName("");
    setArticleType("");
    setArticleContent("");
    setArticleImage(null);
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setArticleImage(event.target.files[0]);
    }
  };

  const convertImageToWebP = async (file: File): Promise<File | null> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = async (event: ProgressEvent<FileReader>) => {
        const img = new window.Image(); // ใช้ window.Image
        img.src = event.target?.result as string;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");
          ctx?.drawImage(img, 0, 0);

          canvas.toBlob((blob) => {
            if (blob) {
              const webpFile = new File([blob], `${file.name}.webp`, {
                type: "image/webp",
              });
              resolve(webpFile);
            } else {
              reject(new Error("Blob creation failed."));
            }
          }, "image/webp");
        };
      };

      reader.onerror = (error: ProgressEvent<FileReader>) => {
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  };

  const handleUpdate = async () => {
    if (selectedArticle) {
      handleCloseModal();
      const result = await Swal.fire({
        title: "ยืนยันการอัปเดต?",
        text: "คุณแน่ใจว่าต้องการอัปเดตบทความนี้หรือไม่?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "ใช่, อัปเดต!",
        cancelButtonText: "ไม่, ยกเลิก",
      });

      if (result.isConfirmed) {
        const formData = new FormData();
        formData.append("ArticleName", articleName);
        formData.append("ArticleType", articleType);
        formData.append("Contents", articleContent.split("\n").join(","));

        // แปลงไฟล์ภาพเป็น .webp ก่อนที่จะอัปโหลด
        if (articleImage) {
          const webpImage = await convertImageToWebP(articleImage);
          if (webpImage) {
            formData.append("ArticleImage", webpImage);
          }
        }

        try {
          await axios.patch(
            `${process.env.NEXT_PUBLIC_API_URL}article/update-articles/${selectedArticle.ArticleID}`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
              },
            }
          );

          setArticles(
            articles.map((article) =>
              article.ArticleID === selectedArticle.ArticleID
                ? {
                    ...article,
                    ArticleName: articleName,
                    ArticleType: articleType,
                    Contents: articleContent.split("\n"),
                    ArticleImage: articleImage
                      ? URL.createObjectURL(articleImage)
                      : article.ArticleImage,
                  }
                : article
            )
          );

          fetchArticles();
          Swal.fire(
            "อัปเดตแล้ว!",
            "บทความของคุณได้ถูกอัปเดตเรียบร้อยแล้ว.",
            "success"
          );
        } catch (error) {
          console.error("Error updating article:", error);
          Swal.fire("เกิดข้อผิดพลาด!", "ไม่สามารถอัปเดตบทความได้.", "error");
        }
      } else {
        Swal.fire("ยกเลิก", "การอัปเดตถูกยกเลิกแล้ว.", "info");
      }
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

  const columns = [
    {
      header: "รูปภาพบทความ",
      Cell: ({ row }: { row: { original: { ArticleImage: string } } }) => (
        <Image
          src={row.original.ArticleImage}
          alt="โปรไฟล์"
          width={50}
          height={50}
          layout="intrinsic"
          className="rounded-lg"
        />
      ),
    },
    {
      header: "ชื่อบทความ",
      accessorKey: "ArticleName",
    },
    {
      header: "ประเภทบทความ",
      accessorKey: "ArticleType",
    },
    {
      header: "วันที่สร้าง",
      accessorKey: "CreatedAt",
    },
    {
      header: "สถานะ",
      accessorKey: "Status",
      accessorFn: (row:Article) => {
        return row.Status === 'Activate' ? 'เปิดการใช้งาน' : row.Status === 'Disable' ? 'ปิดใช้งาน' : 'ไม่ทราบสถานะ';
      },
    },
    {
      header: "แก้ไข",
      Cell: ({ row }: any) => (
        <button
          type="button"
          onClick={() => handleEdit(row.original.ArticleID)}
          className="text-white bg-[#ffca28] hover:bg-[#ffa000] focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
        >
          แก้ไขหัวข้อ
        </button>
      ),
    },
    {
      header: "จัดการคอนเท้นต์",
      Cell: ({ row }: any) => (
        <Modal_Content articleId={row.original.ArticleID} />
      ),
    },
    {
      header: "การใช้งาน",
      Cell: ({ row }: any) => (
        <button
          type="button"
          onClick={() =>
            handleToggleStatus(row.original.ArticleID, row.original.Status)
          }
          className={`text-white ${
            row.original.Status === "Disable"
              ? "bg-blue-500 hover:bg-blue-800"
              : "bg-red-500 hover:bg-red-800"
          } focus:outline-none focus:ring-4 focus:ring-red-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2`}
        >
          {row.original.Status === "Disable" ? "เปิดการใช้งาน" : "ปิดการใช้งาน"}
        </button>
      ),
    },
  ];

  return (
    <ThemeProvider theme={theme}>
      <div className="p-4">
        <Box display="flex" alignItems="flex-start" mb={2}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={7}>
              <h1 className="text-black text-xl mt-2 ml-2">เรื่องรถน่ารู้</h1>
            </Grid>

            <Grid item xs={12} sm={2}>
              <TextField
                type="month"
                label="เลือกเดือนและปี"
                variant="outlined"
                fullWidth
                size="small"
                InputLabelProps={{
                  shrink: true,
                }}
                onChange={handleDateChange}
              />
            </Grid>

            <Grid item xs={12} sm={3}>
              <Grid container spacing={1}>
                <Grid item>
                  <Add_article />
                </Grid>
                <Grid item>
                  <Add_media />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>

        <div className="overflow-x-auto mt-4">
          <MaterialReactTable
            columns={columns}
            data={filteredArticles}
            enableSorting={true}
            enablePagination={true}
          />
        </div>

        <Dialog
          open={openModal}
          onClose={handleCloseModal}
          fullWidth
          maxWidth="md"
        >
          <h1 className="mt-4 ml-6">แก้ไขบทความ</h1>

          <DialogContent>
            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="articleName"
              >
                ชื่อบทความ
              </label>
              <input
                type="text"
                id="articleName"
                className="mt-1 block h-12 w-full border bg-white border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                value={articleName}
                onChange={(e) => setArticleName(e.target.value)}
                placeholder="กรุณากรอกชื่อบทความ"
              />
            </div>

            <div className="mb-4">
              <label
                className="block text-sm font-medium text-gray-700"
                htmlFor="articleType"
              >
                ประเภทบทความ
              </label>
              <select
                id="articleType"
                className="mt-1 block w-full h-12 border bg-white border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                value={articleType}
                onChange={(e) => setArticleType(e.target.value)}
                required
              >
                <option value="" disabled>
                  กรุณาเลือกประเภทบทความ
                </option>
                {articleTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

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
          </DialogContent>
          <DialogActions>
            <button
              type="button"
              onClick={handleCloseModal}
              className="text-white bg-red-600 hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              ยกเลิก
            </button>

            <button
              type="button"
              onClick={handleUpdate}
              className="text-white bg-yellow-400 hover:bg-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-300 font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2"
            >
              อัปเดต
            </button>
          </DialogActions>
        </Dialog>
      </div>
    </ThemeProvider>
  );
}
