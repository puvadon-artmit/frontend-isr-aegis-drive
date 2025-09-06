interface ServiceCenter {
    service_center_name: string;
    type_repair: string;
    address: string;
    phone_number: string;
    business_hours: string;
    status:string
  }
  
  interface Geography {
    geo_id: number;
    geo_name: string;
  }
  
  interface Province {
    province_id: number;
    province_name: string;
  }
  
  interface District {
    district_id: number;
    district_name: string;
  }