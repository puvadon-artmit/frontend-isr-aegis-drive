import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { brand, model, sub_model, year, car_type } = req.query;
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}car-insurance/get-filter-car`;
    const response = await axios.get(url, { params: { brand, model, sub_model, year, car_type } });
    res.status(200).json(response.data);
  } catch (error) {
    console.error('Error fetching car data:', error);
    res.status(500).json({ error: 'Failed to fetch car data' });
  }
}
