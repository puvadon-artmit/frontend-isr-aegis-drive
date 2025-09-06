import axios from 'axios';

export const GetReview = async () => {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}review/get-review`); 
  return response.data;
};
