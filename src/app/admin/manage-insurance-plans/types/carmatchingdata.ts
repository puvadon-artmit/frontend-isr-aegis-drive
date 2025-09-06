interface CarMatchingData {
    company: string;
    insurance_company_image: string;
    plan_id: string;
    price: number;
    level: string;
    repair: string;
    fund: string;
    first_damages: string;
    car_id: string[]; 
  }
  
  interface ContentProps {
    plan_id: string | string[] | undefined;
  }