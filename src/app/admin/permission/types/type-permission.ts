interface Permission {
    permission_id: string;
    permission_name: string;
    description: string;
    component_rights: {
      component_id: string;
      component_name: string;
      description: string;
      created_at: string;
    }[];
  }
  
  interface PermissionResponse {
    role_id: string;
    role_name: string;
    secretcode: string;
    created_at: string;
    permissions: Permission[];
  }
