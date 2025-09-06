import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}user-question/create-user-question`, req.body);
      res.status(response.status).json(response.data);
    } catch (error) {
      console.error("Error sending data:", error);
      if (axios.isAxiosError(error)) {
        res.status(error.response?.status || 500).json({ message: error.message });
      } else {
        res.status(500).json({ message: "Error sending data" });
      }
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
