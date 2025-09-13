import { config } from '@/config/config';
import axios from 'axios';
import type { OrganizationAdminRequestDTO, OrganizationAdminResponseDTO } from '@/interface/organizationInteface';

const API_URL = config.api.API_USERS + '/admins/saveOrganizationWithAdmin';

export const saveOrganizationWithAdmin = async (data: OrganizationAdminRequestDTO): Promise<OrganizationAdminResponseDTO> => {
  try {
    
    const response = await axios.post(API_URL, data, {
      headers: {
        'Content-Type': 'application/json',
        'api-key': config.ApiKeys.APIKEY
      }
    });
    return response.data as OrganizationAdminResponseDTO;
    
  } catch (error: any) {
    console.error('Error saving organization with admin:', error);
    console.error('Error response:', error.response?.data);
    console.error('Error status:', error.response?.status);
    throw error;
  }
};
