import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Autocomplete, TextField, Select, MenuItem, InputLabel, FormControl } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';


export default function Add_InsurancePlans() {
  const [open, setOpen] = useState(false);
  const [company, setCompany] = useState("");
  const [price, setPrice] = useState("");
  const [level, setLevel] = useState("");
  const [repair, setRepair] = useState("");
  const [fund, setFund] = useState("");
  const [firstDamages, setFirstDamages] = useState("");
  const [insuranceCompanyId, setInsuranceCompanyId] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [insuranceCompanies, setInsuranceCompanies] = useState<InsuranceCompany[]>([]);

  const availableExtras = ["ช่วยเหลือฉุกเฉิน", "ภัยธรรมชาติ", "ภัยน้ำท่วม"];

  useEffect(() => {
    const fetchInsuranceCompanies = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}insurance-company/dropdaw-insurance-company`);
        setInsuranceCompanies(response.data);
      } catch (error) {
        console.error("Error fetching insurance companies:", error);
      }
    };
    fetchInsuranceCompanies();
  }, []);

  const handleExtrasChange = (event: any, newValue: string[]) => {
    setExtras(newValue);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      company,
      price: parseFloat(price),
      level: parseInt(level),
      repair,
      fund: parseFloat(fund),
      first_damages: parseFloat(firstDamages),
      insurance_company_id: insuranceCompanyId,
      extras,
    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}insurance-plan/create-plan-insurance`,
        data
      );
      Swal.fire("Success", "แผนประกันถูกเพิ่มเรียบร้อยแล้ว!", "success");
      setOpen(false);
    } catch (error) {
      Swal.fire("Error", "เกิดข้อผิดพลาดในการเพิ่มแผนประกัน!", "error");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="px-3 py-1 bg-[#0f3654] text-white text-sm h-10 mt-2 rounded-full"
      >
        เพิ่มแผนประกัน
      </button>

      {open && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-gray-500 bg-opacity-50">
          <div className="bg-white p-8 rounded-lg w-1/2 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-black rounded-full px-3 py-1"
            >
              <CloseIcon />
            </button>
            <h1 className="text-center text-black text-xl mb-4">เพิ่มแผนประกัน</h1>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                
                {/* Company Name */}
                <div className="mb-4">
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700">บริษัท</label>
                  <TextField
                    fullWidth
                    id="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* Price */}
                <div className="mb-4">
                  <label htmlFor="price" className="block text-sm font-medium text-gray-700">ราคา</label>
                  <TextField
                    fullWidth
                    id="price"
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* Level */}
                <div className="mb-4">
                  <label htmlFor="level" className="block text-sm font-medium text-gray-700">ระดับ</label>
                  <TextField
                    fullWidth
                    id="level"
                    type="number"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* Repair Type */}
                <div className="mb-4">
                  <label htmlFor="repair" className="block text-sm font-medium text-gray-700">ประเภทซ่อม</label>
                  <TextField
                    fullWidth
                    id="repair"
                    value={repair}
                    onChange={(e) => setRepair(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* Fund */}
                <div className="mb-4">
                  <label htmlFor="fund" className="block text-sm font-medium text-gray-700">ทุนประกัน</label>
                  <TextField
                    fullWidth
                    id="fund"
                    type="number"
                    value={fund}
                    onChange={(e) => setFund(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* First Damages */}
                <div className="mb-4">
                  <label htmlFor="firstDamages" className="block text-sm font-medium text-gray-700">ค่าเสียหายส่วนแรก</label>
                  <TextField
                    fullWidth
                    id="firstDamages"
                    type="number"
                    value={firstDamages}
                    onChange={(e) => setFirstDamages(e.target.value)}
                    variant="outlined"
                  />
                </div>

                {/* Insurance Company Dropdown */}
                <div className="mb-4">
                  <FormControl fullWidth>
                    <InputLabel id="insuranceCompanyId-label">บริษัทประกัน</InputLabel>
                    <Select
                      labelId="insuranceCompanyId-label"
                      id="insuranceCompanyId"
                      value={insuranceCompanyId}
                      onChange={(e) => setInsuranceCompanyId(e.target.value)}
                      label="บริษัทประกัน"
                    >
                      {insuranceCompanies.map((company) => (
                        <MenuItem key={company.InsuranceCompanyID} value={company.InsuranceCompanyID}>
                          {company.InsuranceCompanyName}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>

                <div>
                  <Autocomplete
                    multiple
                    fullWidth
                    size="medium"
                    disableCloseOnSelect
                    filterSelectedOptions
                    options={availableExtras}
                    getOptionLabel={(option) => option}
                    value={extras}
                    onChange={handleExtrasChange}
                    renderInput={(params) => (
                      <TextField {...params} label="รายการ" variant="outlined" />
                    )}
                  />
                </div>
              </div>

              <div className="text-center mt-4">
                <button  onClick={() => setOpen(false)} type="submit" className="px-6 py-2 bg-red-500 hover:bg-red-800 text-white rounded-md mr-1">
                  ปิด
                </button>
                <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-800 text-white rounded-md">
                    บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}