"use client"
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Robotchat from "../image/contact/technical-support.png";
import { FaFacebook, FaLine, FaTimes } from 'react-icons/fa'; 
import { motion, AnimatePresence } from 'framer-motion';

const splitText = (text: string): JSX.Element[] => {
  return text.split('').map((char: string, index: number) => (
    <motion.span
      key={index}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, delay: index * 0.04 }} 
    >
      {char}
    </motion.span>
  ));
};

export default function Contact_Chat() {
  const [showMenu, setShowMenu] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(true); 
  const menuRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = useCallback(() => {
    if (showMenu && !isAnimating) {
      setIsAnimating(true);
      setShowMenu(false);
      setTimeout(() => setIsAnimating(false), 300); 
    }
  }, [showMenu, isAnimating]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [closeMenu]);

  const handleToggleMenu = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setShowMenu(prev => !prev);
      setTimeout(() => setIsAnimating(false), 300); 
    }
  };

  const handleCloseComponent = () => {
    setIsVisible(false); 
  };


  return (
    isVisible && ( 
      <div className="fixed bottom-0 right-0 p-4 rounded-lg z-50">
        <div className="flex items-center relative">
        {!showMenu && (
        <motion.span
          className="text-base font-semibold text-black bg-blue-100 p-2 rounded-xl rounded-br-none shadow-md mr-2 mb-6"
          initial={{ opacity: 0, translateY: -20 }} 
          animate={{ opacity: 1, translateY: 0 }} 
          transition={{ duration: 0.5 }}
        >
          ติดต่อฝ่ายสนับสนุน
        </motion.span>
      )}
          
          <div 
            className="border-2 border-gray-200 bg-gray-100 hover:bg-[#02345d] hover:border-x-blue-400 hover:border-[3px] rounded-full p-1 transform transition-transform duration-200 hover:scale-110 cursor-pointer"
            onClick={handleToggleMenu}
          >
            <Image 
              src={Robotchat} 
              alt="Technical Support" 
              width={50} 
              height={50} 
            />
          </div>

          <button 
            className="absolute top-[-8px] right-0 p-1 bg-gray-600 rounded-full" 
            onClick={handleCloseComponent}
            aria-label="Close"
          >
            <FaTimes size={14} className="text-gray-400" /> 
          </button>

          <AnimatePresence>
            {showMenu && (
              <motion.div 
                ref={menuRef} 
                className="absolute bottom-7 w-60 mr-[70px] right-0 bg-white max-w-sm shadow-lg p-3 rounded-3xl space-y-2 rounded-br-none"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }} 
                exit={{ opacity: 0, y: -20 }} 
                transition={{ duration: 0.3 }} 
              >

                
                <a href="https://facebook.com" className="flex items-center hover:bg-gray-200 p-1 rounded-3xl bg-gray-100 transition">
                  <div className="rounded-full p-1">
                    <FaFacebook size={30} className="text-blue-600" />
                  </div>
                  <span className="text-blue-600 ml-2 text-sm">ติดต่อเราผ่าน Facebook</span>
                </a>
                <a href="https://line.me" className="flex items-center hover:bg-gray-200 p-1 rounded-3xl bg-gray-100 transition">
                  <div className="rounded-full p-1">
                    <FaLine size={30} className="text-green-600" />
                  </div>
                  <span className="text-green-600 ml-2 text-sm">ติดต่อเราผ่าน Line</span>
                </a>


              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  );
}
