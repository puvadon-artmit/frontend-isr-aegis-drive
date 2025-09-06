import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";
import TurndownService from "turndown";
import Swal from "sweetalert2";
import Image from 'next/image';

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });
const turndownService = new TurndownService();

interface MediaContent {
  media_content_id: string;
  content_url: string;
  content_path: string;
}

interface ModalContentProps {
  articleId: string | null; 
}

const Modal_Content_Edit: React.FC<ModalContentProps> = ({ articleId }) => {  
  const [open, setOpen] = useState<boolean>(false);
  const [contentText, setContentText] = useState<string>("");
  const [mediaContent, setMediaContent] = useState<MediaContent[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageSelectionModalOpen, setImageSelectionModalOpen] = useState<boolean>(false);
  const [imageCounter, setImageCounter] = useState<number>(1);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setContentText("");
    setSelectedImage(null);
    setImageCounter(1);
    setImageSelectionModalOpen(false);
  };

  useEffect(() => {
    const fetchMediaContent = async () => {
      try {
        const response = await fetch("http://127.0.0.1:6767/api/media-content/get-all-media-content");
        const data = await response.json();
        setMediaContent(data);
      } catch (error) {
        console.error("Error fetching media content:", error);
      }
    };

    fetchMediaContent();
  }, []); 
  
  useEffect(() => {
    if (open && articleId) {
      const fetchArticleContent = async () => {
        try {
          const response = await fetch(`http://127.0.0.1:6767/api/article/get-content-by-article-id/${articleId}`);
          const data = await response.json();
          setContentText(data.ContentText);
        } catch (error) {
          console.error("Error fetching article content:", error);
        }
      };

      fetchArticleContent();
    }
  }, [open, articleId]); 

  const handleImageSelection = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    confirmAddImage(imageUrl); 
  };

  const confirmAddImage = (imageUrl: string) => {
    Swal.fire({
      title: 'ยืนยันการเพิ่มรูปภาพ?',
      text: "คุณต้องการเพิ่มรูปภาพนี้ในคอนเทนต์หรือไม่?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'ใช่, เพิ่มรูปภาพ!'
    }).then((result) => {
      if (result.isConfirmed) {
        const markdownImage = `![Image ${imageCounter}](${imageUrl})`;
        setContentText((prevContent) => `${prevContent}\n${markdownImage}`);
        setImageCounter((prevCounter) => prevCounter + 1);
        setSelectedImage(null);
        Swal.fire('สำเร็จ!', 'รูปภาพถูกเพิ่มลงในคอนเทนต์แล้ว.', 'success');
      }
    });
  };
  

  const handleSave = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:6767/api/article/update-content/${articleId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ content_text: contentText }),
      });

      if (response.ok) {
        Swal.fire('สำเร็จ!', 'บทความถูกอัปเดตเรียบร้อยแล้ว.', 'success');
        handleClose(); // ปิด modal
      } else {
        const errorData = await response.json();
        Swal.fire('เกิดข้อผิดพลาด!', errorData.error, 'error');
      }
    } catch (error) {
      console.error("Error updating article content:", error);
      Swal.fire('เกิดข้อผิดพลาด!', 'ไม่สามารถอัปเดตบทความได้', 'error');
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleOpen}
        className="text-white bg-[#00345c] hover:bg-[#9c9c9c] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
      >
        แก้ไขคอนเทนต์
      </button>

      {open && (
        <div
          className="fixed inset-0 flex items-center justify-center w-full bg-gray-800 bg-opacity-75 z-1000 p-3 mt-28 sm:mt-16"
          onClick={handleClose}
        >
          <div
            className="relative bg-white rounded-lg w-full max-w-4xl p-6 z-60"
            onClick={(e) => e.stopPropagation()}
          >
            <h1 className="text-lg mb-4 text-center text-black">แก้ไขคอนเทนต์</h1>

            <hr className="w-48 h-1 mx-auto my-4 bg-gray-200 border-0 rounded" />

            <ReactQuill
              theme="snow"
              value={contentText}
              onChange={setContentText}
              placeholder="พิมพ์คอนเทนต์ในรูปแบบ Markdown..."
              className="mb-4 text-black"
            />

            <button
              onClick={() => setImageSelectionModalOpen(true)}
              className="text-blue-600 hover:underline mb-4"
            >
              เลือกรูปภาพที่ต้องการเพิ่ม
            </button>

            <div className="flex justify-center mt-4">
              <button
                type="button"
                onClick={handleSave}
                className="text-white bg-green-700 hover:bg-green-800 font-medium rounded-lg text-sm px-5 py-2.5 me-2"
              >
                บันทึก
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

{imageSelectionModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center w-full bg-gray-800 bg-opacity-75 z-1000 p-3"
          onClick={() => setImageSelectionModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg w-full max-w-4xl p-6 z-60"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-center mb-4 text-black">เลือกรูปภาพที่ต้องการเพิ่ม</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {mediaContent.map((item) => (
                <button
                  key={item.media_content_id}
                  onClick={() => handleImageSelection(item.content_path)}
                  className="p-2 border rounded bg-gray-200 hover:bg-gray-300"
                >
                  <Image
                    src={item.content_url}
                    width={100}
                    height={100}
                    className="w-20 h-20 object-cover"
                    alt="Media"
                  />
                </button>
              ))}
            </div>
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setImageSelectionModalOpen(false)}
                className="text-white mt-8 bg-gray-600 hover:bg-gray-700 font-medium rounded-lg text-sm px-5 py-2.5"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default Modal_Content_Edit;
