"use client";
import React, { useState } from 'react';
import { Container, Box, AccordionProps, AccordionSummaryProps, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Image from 'next/image'
import who from "../image/question/who.png"

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
    border: `0.2px solid ${theme.palette.divider}`,
    marginBottom: 0,
}));

const AccordionSummary = styled((props: AccordionSummaryProps) => (
    <MuiAccordionSummary
        expandIcon={<ArrowForwardIosSharpIcon style={{ fontSize: '0.9rem' }} />}
        {...props}
    />
))(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? 
        'rgba(255, 255, 255, .05)' : 'rgba(0, 0, 0, .03)',
    flexDirection: 'row-reverse',
    '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
        transform: 'rotate(90deg)',
    },
    '& .MuiAccordionSummary-content': {
        marginLeft: theme.spacing(1),
    },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
    padding: theme.spacing(2),
    borderTop: '1px solid rgba(0, 0, 0, .125)',
}));

export default function Foreign_travel2() {
    const [expanded, setExpanded] = useState<string | false>('panel1');

    const handleChange = (panel: string) => 
        (event: React.SyntheticEvent, newExpanded: boolean) => {
            setExpanded(newExpanded ? panel : false);
        };

    return (
        <div className="flex justify-center">
        <Box className="relative bg-slate-300 w-full max-w-screen-lg rounded-xl px-4 pb-8">
            {/* รูปภาพที่อยู่ด้านบนของบล็อค */}
            <Image
                src={who}
                width={80}
                height={50}
                alt="question icon"
                className="absolute right-0 top-[-40px] transform rotate-12" 
            />
            <p className="font-bold text-center mt-10 text-3xl text-black mb-8">
                ซื้อประกันรถยนต์
            </p>
    
            <div className="grid gap-0"> 
                {accordionItems.map((item, index) => (
                    <div key={index}>
                        <Accordion 
                            expanded={expanded === item.panel} 
                            onChange={handleChange(item.panel)}
                        >
                            <AccordionSummary 
                                aria-controls={`${item.panel}-content`} 
                                id={`${item.panel}-header`}
                            >
                                <p className="text-lg">{item.summary}</p>
                            </AccordionSummary>
                            <AccordionDetails>
                                <p>{item.details}</p>
                            </AccordionDetails>
                        </Accordion>

                        {index < accordionItems.length - 1 && <Divider sx={{ height: 0 }} />}
                    </div>
                ))}
            </div>
        </Box>
    </div>
    
    
    );
}

const accordionItems = [
    {
        panel: 'panel1',
        summary: 'ประกันภัยรถยนต์จำเป็นแค่ไหน ไม่ทำได้มั้ย?',
        details: 'ประกันภัยรถยนต์ช่วยแบ่งเบาภาระของผู้ขับขี่ ...',
    },
    {
        panel: 'panel2',
        summary: 'ประกันภัยรถยนต์ประเภทไหนที่เหมาะกับคุณ?',
        details: 'หากคุณมีรถใหม่ควรเลือกประกันชั้น 1 ...',
    },
    {
        panel: 'panel3',
        summary: 'ซื้อรถยนต์คันแรก ควรทำประกันภัยรถยนต์ชั้นไหนดี?',
        details: 'แนะนำให้ทำประกันชั้น 1 สำหรับมือใหม่ ...',
    },
    {
        panel: 'panel4',
        summary: 'ค่าใช้จ่ายที่ต้องพิจารณาก่อนซื้อประกันภัยรถยนต์',
        details: 'ตรวจสอบค่าเบี้ยประกันและค่าธรรมเนียมเพิ่มเติม...',
    },
    {
        panel: 'panel5',
        summary: 'ทำอย่างไรถึงจะเลือกประกันภัยรถยนต์ที่คุ้มค่าที่สุด?',
        details: 'เปรียบเทียบความคุ้มครองจากหลายบริษัท ...',
    },
];
