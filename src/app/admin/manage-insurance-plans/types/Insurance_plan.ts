interface InsuranceData {
   plan_id: string;
    company: string;
    price: string;
    level: string;
    repair: string;
    fund: string;
    first_damages: string;
    extras: string[];
    damaged_car: number; 
    lost_vehicle: number; 
    ext_life_per_person: number;  
    outsider_life_per_time: number;  
    third_party_property: number;
    deductible_property_damage: string;  
    personal_accident: string;  
    medical_expenses_per_person: string;  
    driver_bail: number;  
    insurance_company_image: string;
  }
  

  type InsuranceCompany = {
    InsuranceCompanyID: string;
    InsuranceCompanyName: string;
    InsuranceCompanyImage: string;
  };
  