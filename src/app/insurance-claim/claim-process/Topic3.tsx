"use client";
import * as React from "react";
import Accordion from "@mui/material/Accordion";
import AccordionActions from "@mui/material/AccordionActions";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";

export default function Topic3() {
  const accordionItems = [
    {
      panel: "panel1",
      summary: "ขั้นตอนแรกในการแจ้งเคลม",
      details:
        "ถ่ายรูปความเสียหายและจดบันทึกรายละเอียดสำคัญ เช่น หมายเลขทะเบียนรถและสถานที่เกิดเหตุ...",
    },
    {
      panel: "panel2",
      summary: "การติดต่อบริษัทประกัน",
      details:
        "โทรแจ้งบริษัทประกันผ่านสายด่วนของ ISR BY Aegis Drive หรือแจ้งผ่านช่องทางการติดต่อ ISR BY Aegis Drive...",
    },
    {
      panel: "panel3",
      summary: "การประเมินและอนุมัติ",
      details:
        "เมื่อแจ้งเคลมเรียบร้อย บริษัทจะตรวจสอบเอกสารและประเมินความเสียหาย...",
    },
    {
      panel: "panel4",
      summary: "การซ่อมแซมรถยนต์",
      details:
        "นำรถเข้าซ่อมที่ศูนย์บริการหรืออู่ในเครือที่บริษัทประกันแนะนำ...",
    },
    {
      panel: "panel5",
      summary: "การติดตามสถานะเคลม",
      details:
        "สามารถติดตามสถานะการเคลมแบบเรียลไทม์ผ่านระบบ ISR BY Aegis Drive ได้ตลอด 24 ชั่วโมง...",
    },
  ];

  return (
    <div className="flex justify-center p-2">
      <div className="max-w-4xl w-full bg-white px-6 py-6 md:px-8 md:py-12 rounded-lg shadow-sm">
        <div>
          {accordionItems.map((item, index) => (
            <Accordion key={index} defaultExpanded={index === 0}>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                aria-controls={`${item.panel}-content`}
                id={`${item.panel}-header`}
                className={`${
                    index === 0 ? 'bg-blue-100 rounded-t-md' : 'bg-blue-100'
                  }`}
              >
                {item.summary}
              </AccordionSummary>
              <AccordionDetails>
                {item.details}
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>
    </div>
  );
}
