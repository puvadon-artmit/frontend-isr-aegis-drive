interface Brand {
  BrandName: string;
  BrandImage: string;
}

interface Car {
  model: string;
  sub_model: string;
  year: number;
  brand: string;
}

interface SelectBrandProps {
  brands: Brand[];
  insurance: InsuranceCompany[];
}
