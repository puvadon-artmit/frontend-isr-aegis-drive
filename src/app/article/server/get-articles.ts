import axios from 'axios';

export const GetArticles = async () => {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}article/get-by-type?type=นำเสนอ`); 
  return response.data;
};

export const GetArticleLifestyle = async () => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}article/get-by-type?type=ไลฟ์สไตล์`); 
    return response.data;
  };
  
export const GetContentcar = async () => {
    const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}article/get-by-type?type=เรื่องรถน่ารู้`); 
    return response.data;
  };
  