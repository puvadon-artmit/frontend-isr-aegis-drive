import axios from 'axios';

export const GetQuestionBYType = async () => {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}question/get-all`); 
  return response.data;
};
