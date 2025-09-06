import axios from 'axios';

export const GetInsurancePlanById = async (plan_id: string) => {
  const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/insurance-plan/get-plan-by-id?plan_id=${plan_id}`);
  return response.data;
};
