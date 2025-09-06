interface InsurancePlan {
    plan_id: string;
    price: number;
    level: number;
    repair: string;
    fund: number;
    first_damages: number;
    extras: string[];
    company: string;
    insurance_company_image: string;
  }
  
  interface CompareInsuranceProps {
    selectedPlans: string[];
  }