export const fetchBrandCar = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}brand-car/get-type-car?type-car=car`);
  
    if (!response.ok) {
      throw new Error("Failed to fetch recommended type car");
    }
  
    const data = await response.json();
    return data;
  };