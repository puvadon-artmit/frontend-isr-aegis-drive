import React from 'react';
import Error from '../image/icon_user/error.png';
import Image from 'next/image';

interface PopupProps {
  message: string;
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ message, onClose }) => {
  if (message === "เข้าสู่ระบบสำเร็จ") {
    return null; 
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />
      <div className="bg-white text-black p-6 rounded-lg shadow-lg z-10 w-96 relative"> 
        <div className="absolute top-[-30px] right-[-10px]"> 
          <Image src={Error} alt="Error Icon" width={60} height={50} />
        </div>
        <h2 className="text-xl font-bold mb-4 text-center">แจ้งเตือน</h2>
        <p className='text-center mb-8 text-xl'>{message}</p>
        <div className='flex justify-center'>
          <button
            className="mt-4 w-20 bg-red-600 text-white font-semibold py-2 rounded-md hover:bg-red-800 transition duration-200"
            onClick={onClose}
          >
            ปิด
          </button>
        </div>
      </div>
    </div>
  );
};

export default Popup;
