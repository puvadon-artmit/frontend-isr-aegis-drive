import axios from 'axios';

export const GetServiceCenter = async () => {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}service-center/get-all`); 
  return response.data;
};
