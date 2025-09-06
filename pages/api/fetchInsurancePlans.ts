// pages/api/fetchInsurancePlans.ts
import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { model, sub_model, year } = req.query;


  try {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car-insurance/?model=${model}&sub_model=${sub_model}&year=${year}`);
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error fetching insurance plans:', error);
    res.status(500).json({ error: 'Error fetching insurance plans' });
  }
}
