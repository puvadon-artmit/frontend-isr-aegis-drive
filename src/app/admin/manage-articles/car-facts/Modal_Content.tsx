import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Dialog, DialogActions, DialogContent, DialogTitle, Button } from "@mui/material";
import MDEditor from '@uiw/react-md-editor';
import Swal from "sweetalert2";
import Image from 'next/image';

interface MediaContent {
  media_content_id: string;
  content_url: string;
  content_path: string;
}

interface ModalContentProps {
  articleId: string | null; 
}

const Modal_Content: React.FC<ModalContentProps> = ({ articleId }) => {  
  const [open, setOpen] = useState<boolean>(false);
  const [contentText, setContentText] = useState<string>("");
  const [mediaContent, setMediaContent] = useState<MediaContent[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageSelectionModalOpen, setImageSelectionModalOpen] = useState<boolean>(false);
  const [imageCounter, setImageCounter] = useState<number>(1);
  const [existingContent, setExistingContent] = useState<string | null>(null);

  const handleOpen = () => {
    setOpen(true);
  };

  useEffect(() => {
    if (open && articleId) {
        const fetchArticleContent = async () => {
            try {
                const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}article/get-content-by-article-id/${articleId}`);
                
                if (response.status === 404) {
                    setContentText("");
                    return;
                }

                const data = await response.json();
                setExistingContent(data.ContentText); 
                setContentText(data.ContentText);
            } catch (error) {
                console.error("Error fetching article content:", error);
            }
        };

        fetchArticleContent();
    }
  }, [open, articleId]);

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
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}media-content/get-all-media-content`);
        const data = await response.json();
        setMediaContent(data);
      } catch (error) {
        console.error("Error fetching media content:", error);
      }
    };

    fetchMediaContent();
  }, []);

  const handleImageSelection = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    confirmAddImage(imageUrl);
  };

  const confirmAddImage = (imageUrl: string) => {
        const markdownImage = `![Image ${imageCounter}](${imageUrl})`;
        setContentText((prevContent) => `${prevContent}\n${markdownImage}`);
        setImageCounter((prevCounter) => prevCounter + 1);
        setSelectedImage(null);
        Swal.fire('สำเร็จ!', 'รูปภาพถูกเพิ่มลงในคอนเทนต์แล้ว.', 'success');
      
  };

  const handleSave = async () => {
    setOpen(false);
    const result = await Swal.fire({
      title: 'ยืนยันการบันทึก?',
      text: "คุณต้องการบันทึกคอนเทนต์นี้หรือไม่?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'ใช่, บันทึก!'
    });
  
    if (result.isConfirmed) {
      const payload = {
        ArticleID: articleId, 
        ContentText: contentText,
      };
  
      try {
        let response;

        if (existingContent) {
          response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}article/update-content/${articleId}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
          });
        } else {
          response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}article/create-content`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
          });
        }

        if (response.ok) {
          Swal.fire('สำเร็จ!', 'คอนเทนต์ถูกเพิ่ม/อัปเดตเรียบร้อยแล้ว.', 'success');
          handleClose();
        } else {
          const errorData = await response.json();
          Swal.fire('ล้มเหลว!', errorData.error || 'ไม่สามารถเพิ่มหรืออัปเดตคอนเทนต์ได้.', 'error');
        }
      } catch (error) {
        console.error("Error:", error);
        Swal.fire('เกิดข้อผิดพลาด!', 'เกิดข้อผิดพลาดในการบันทึกข้อมูล.', 'error');
      }
    }
  };


  const handleContentChange = (value?: string | undefined) => {
    if (value) {
        setContentText(value);
    } else {
        setContentText(""); // หรือคุณอาจต้องการจัดการกับค่าที่เป็น undefined ตามความเหมาะสม
    }
};
  
  return (
    <div>
      <button
        type="button"
        onClick={handleOpen}
        className="text-white bg-[#00345c] hover:bg-[#9c9c9c] focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-5 py-2.5 text-center"
      >
        จัดการคอนเทนต์
      </button>

      {/* Content Modal */}
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md">
        <DialogTitle>จัดการคอนเทนต์</DialogTitle>
        <DialogContent>
          <MDEditor
            value={contentText}
            onChange={handleContentChange}
            preview="live"
            className="mb-4 text-black"
          />
          <button
            onClick={() => setImageSelectionModalOpen(true)}
            className="flex items-center justify-center gap-2 px-4 py-2 mb-4 text-white bg-blue-500 rounded-lg shadow-lg hover:bg-blue-600 hover:shadow-xl transition duration-200 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 4.5v15m7.5-7.5h-15"
              />
            </svg>
            เลือกรูปภาพที่ต้องการเพิ่ม
          </button>
        </DialogContent>
        <DialogActions>
        <button 
          onClick={handleClose} 
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200"
        >
          ปิด
        </button>
        <button 
          onClick={handleSave} 
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition duration-200"
        >
          บันทึก
        </button>
        </DialogActions>
      </Dialog>

      {/* Image Selection Modal */}
      <Dialog open={imageSelectionModalOpen} onClose={() => setImageSelectionModalOpen(false)} fullWidth maxWidth="sm">
        <DialogTitle>เลือกรูปภาพที่ต้องการเพิ่ม</DialogTitle>
        <DialogContent>
          <div className="flex flex-wrap gap-2 justify-center max-h-80 overflow-y-scroll">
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
        </DialogContent>

        <DialogActions className="flex justify-center text-center">
          <button onClick={() => setImageSelectionModalOpen(false)} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-200">
            ปิด
          </button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Modal_Content;
