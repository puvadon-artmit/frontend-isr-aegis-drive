"use client"
// ./src/app/SelectInsurance.tsx
import React, { useEffect, useState } from 'react';
import Image from 'next/image'; 
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { motion } from "framer-motion";

interface InsuranceCompany {
  InsuranceCompanyName: string;
  InsuranceCompanyImage: string;
}

interface SelectInsuranceProps {
  insurance: InsuranceCompany[];  
}

export default function SelectInsurance({ insurance }: SelectInsuranceProps) {
  const [selectedCompany, setSelectedCompany] = useState<InsuranceCompany | null>(null);
  const [isOpenCompany, setisOpenCompany] = useState(false);

  const handleCompanySelect = (company: InsuranceCompany) => {
    setSelectedCompany(company);
    setisOpenCompany(false);
  };

  return (
    <div className="relative mt-4 w-full">
      <div
        onClick={() => setisOpenCompany(!isOpenCompany)}
        className="shadow appearance-none border rounded-md p-3 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white py-2 px-3 text-gray-700 leading-tight cursor-pointer flex justify-between items-center h-12"
      >
        <span>
          {selectedCompany ? (
            <div className="flex items-center">
              <Image 
                src={selectedCompany.InsuranceCompanyImage} 
                alt={selectedCompany.InsuranceCompanyName} 
                className="h-6 w-6 mr-2 rounded-md" 
                width={24} 
                height={24} 
                priority 
              />
              {selectedCompany.InsuranceCompanyName}
            </div>
          ) : (
            <span className="text-gray-400">เลือกบริษัทประกันภัย</span>
          )}
        </span>
        <motion.div
          initial={{ rotate: 0 }} 
          animate={{ rotate: isOpenCompany ? 180 : 0 }} 
          transition={{ duration: 0.3 }} 
        >
          <KeyboardArrowDownIcon className="text-gray-800 h-6 w-6" />
        </motion.div>
      </div>

      {isOpenCompany && (
        <div className="absolute z-10 mt-1 w-[250px] sm:w-[400px] md:w-[400px] lg:w-[450px] bg-white border border-gray-300 rounded-md shadow-lg">
          {insurance.map((company, index) => (
            <div
              key={index}
              onClick={() => handleCompanySelect(company)}
              className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
            >
              <Image 
                src={company.InsuranceCompanyImage} 
                alt={company.InsuranceCompanyName} 
                className="h-6 w-6 mr-2 rounded-md" 
                width={24} 
                height={24} 
              />
              <span className='text-black'>{company.InsuranceCompanyName}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
