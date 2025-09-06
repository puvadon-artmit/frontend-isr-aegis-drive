import React, { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Checkbox, FormControlLabel } from '@mui/material';

export default function SettingCookies() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
    <button
        onClick={handleOpenModal}
        className="flex-grow min-w-[120px] bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-full transition"
      >
        การตั้งค่าคุกกี้
      </button>

      <Dialog open={isModalOpen} onClose={handleCloseModal}>
        <DialogTitle>ตั้งค่าคุกกี้</DialogTitle>
        <DialogContent>
          <DialogContentText>
            กรุณาเลือกการตั้งค่าคุกกี้ที่คุณต้องการ:
          </DialogContentText>
          <FormControlLabel
            control={<Checkbox />}
            label="การใช้งานคุกกี้ที่ไม่จำเป็น"
          />
          <FormControlLabel
            control={<Checkbox />}
            label="การใช้งานคุกกี้สำหรับการวิเคราะห์"
          />
          <FormControlLabel
            control={<Checkbox />}
            label="การใช้งานคุกกี้สำหรับโฆษณา"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseModal} color="primary">
            บันทึก
          </Button>
          <Button onClick={handleCloseModal} color="secondary">
            ยกเลิก
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
