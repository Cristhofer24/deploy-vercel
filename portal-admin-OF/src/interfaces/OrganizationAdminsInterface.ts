
export interface OrganizationAdminRequestDTO {
    nameOrganization: string;
    addressOrganization: string;
    phoneOrganization: string;
    emailOrganization: string;
    adminEmail: string;
    adminPassword: string;
  }
  
  export interface OrganizationAdminResponseDTO {
    organizationId: string;
    nameOrganization: string;
    addressOrganization: string;
    phoneOrganization: string;
    emailOrganization: string;
    adminId: string;
    adminEmail: string;
    adminRole: string;
    active: boolean;
  }