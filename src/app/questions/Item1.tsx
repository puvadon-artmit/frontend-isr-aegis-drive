"use client";
import React, { useState } from 'react';
import { Container, Box, AccordionProps, AccordionSummaryProps, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Image from 'next/image'
import who from "../image/question/question-mark (2).png"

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

interface QuestionProps {
    question?: TypeQuestion[];
  }


  export default function Foreign_travel({ question = [] }: QuestionProps) {
    const [expanded, setExpanded] = useState<string | false>('panel1');

    const handleChange = (panel: string) => 
        (event: React.SyntheticEvent, newExpanded: boolean) => {
            setExpanded(newExpanded ? panel : false);
        };

    const sortedQuestions = [...question].sort((a, b) => {
        const panelA = parseInt(a.panel.replace('panel', ''), 10);
        const panelB = parseInt(b.panel.replace('panel', ''), 10);
        return panelA - panelB;
    });

    return (
        <div className="flex justify-center">
            <Box className="relative bg-slate-300 w-full max-w-screen-lg rounded-xl px-4 pb-8">
                <Image
                    src={who}
                    width={80}
                    height={50}
                    alt="question icon"
                    className="absolute right-0 top-[-40px] transform rotate-12" 
                />
                <p className="font-bold text-center mt-10 text-3xl text-black mb-8">
                    ซื้อประกัน ISR
                </p>
        
                <div className="grid gap-0"> 
                    {sortedQuestions.map((item, index) => (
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
                                    <p>{item.detail}</p>
                                </AccordionDetails>
                            </Accordion>

                            {index < sortedQuestions.length - 1 && <Divider sx={{ height: 0 }} />}
                        </div>
                    ))}
                </div>
            </Box>
        </div>
    );
}