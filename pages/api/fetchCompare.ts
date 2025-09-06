// pages/api/fetchCompare.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export interface InsurancePlan {
    plan_id: string;
    company: string;
    price: number;
    level: string;
    insurance_company_image: string;
  }

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { ids } = req.query;

  if (!ids) {
    return res.status(400).json({ error: "Missing 'ids' parameter." });
  }

  try {
    const response = await axios.get<InsurancePlan[]>(`${process.env.NEXT_PUBLIC_API_URL}insurance-plan/get-plan-by-ids?ids=${ids}`);
    res.status(200).json(response.data);
  } catch (error) {
    res.status(500).json({ error: "ไม่สามารถดึงข้อมูลแผนประกันภัยได้" });
  }
}
