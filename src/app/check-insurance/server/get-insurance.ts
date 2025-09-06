export const fetchInsurance = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}insurance-company/get-insurance-company`);
  
    if (!response.ok) {
      throw new Error("Failed to fetch recommended insurance");
    }
  
    const data = await response.json();
    return data;
  };