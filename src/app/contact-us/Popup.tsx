import React from 'react';
import Error from '../image/contact/signboard.png';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface PopupProps {
  onClose: () => void;
}

const Popup: React.FC<PopupProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="fixed inset-0 bg-black opacity-50" onClick={onClose} />
      <motion.div
        className="bg-white text-black p-6 rounded-lg shadow-lg z-10 w-96 relative"
        initial={{ opacity: 0, scale: 0.5 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0, scale: 0.5 }} 
        transition={{ duration: 0.3 }} 
      >
        <div className="absolute top-[-30px] right-[-10px]">
          <Image src={Error} alt="Error Icon" width={60} height={50} />
        </div>
        <h2 className="text-xl font-bold mb-4 text-center">ขอบคุณที่แบ่งปันความคิดเห็น</h2>
<p className='text-center mb-8 text-xl'>เราจะนำความคิดเห็นของคุณไปปรับปรุงบริการให้ดียิ่งขึ้น</p>

        <div className='flex justify-center'>
          <button
            className="mt-4 w-20 bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-800 transition duration-200"
            onClick={onClose}
          >
            ตกลง
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Popup;
