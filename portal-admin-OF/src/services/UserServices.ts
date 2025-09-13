import axios from 'axios'
import { config } from "@/config";
import type { UserList } from "@/type/interface-user";
import type { IuserList } from "@/type/interfaces";
import { getOrganizationId, getToken } from "@/utils/auth"; 

export class ListUser implements IuserList {
  private readonly apiUrl = config.api.API_USERS;

  async getAllUsers(): Promise<UserList[]> {
    const organizationId = getOrganizationId();
    const token = getToken();

    if (!organizationId) {
      throw new Error("No se encontró idOrganizacion en localStorage");
    }

    if (!token) {
      throw new Error("No se encontró token de autenticación");
    }

    try {
      const response = await axios.get(`${this.apiUrl}/users/all`, {
        headers: {
          'api-key': config.ApiKeys.APIKEY,
          'Authorization': `Bearer ${token}`,
        },
      });

      const allUsers: UserList[] = response.data;

      const filteredUsers = allUsers.filter(
        (user) => user.organizationId === organizationId
      );

      return filteredUsers;
    } catch (error) {
      throw new Error("Error al cargar la lista");
    }
  }

  async activateUser(userId: string): Promise<string> {
    const token = getToken();

    if (!token) {
      throw new Error("No se encontró token de autenticación");
    }

    try {
      const response = await axios.patch(`${this.apiUrl}/users/activate/${userId}`, {}, {
        headers: {
          'api-key': config.ApiKeys.APIKEY,
          'Authorization': `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      throw new Error("Error al activar el usuario");
    }
  }

  async deactivateUser(userId: string): Promise<string> {
    const token = getToken();

    if (!token) {
      throw new Error("No se encontró token de autenticación");
    }

    try {
      const response = await axios.put(`${this.apiUrl}/users/deactivate/${userId}`, {}, {
        headers: {
          'api-key': config.ApiKeys.APIKEY,
          'Authorization': `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      throw new Error("Error al desactivar el usuario");
    }
  }
}
