export const fetchBrandVan = async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}brand-car/get-type-car?type-car=van`);
  
    if (!response.ok) {
      throw new Error("Failed to fetch recommended type van");
    }
  
    const data = await response.json();
    return data;
};