interface TypeServiceCenter {
    service_center_name: string;
    type_repair: string;
    address: string;
    location: string;
    business_hours: string;
    phone_number: string;
    status: string;
    distance: number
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
  
  interface ServiceCenterProps {
    servicecenter?: TypeServiceCenter[];
  }