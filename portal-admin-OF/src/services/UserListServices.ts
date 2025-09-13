import { config } from "@/config";
import type { UserList } from "@/type/interface-user";
import type { IuserList } from "@/type/interfaces";
import { getOrganizationId } from "@/utils/auth"; 

export class ListUser implements IuserList {
  private readonly apiUrl = config.api.API_USERS;

  async getAllUsers(): Promise<UserList[]> {
    const organizationId = getOrganizationId();

    if (!organizationId) {
      throw new Error("No se encontró idOrganizacion en localStorage");
    }

    const response = await fetch(`${this.apiUrl}/users/all`, {
      headers: {
        'api-key': config.ApiKeys.APIKEY,
      },
    });

    if (!response.ok) {
      throw new Error("Error al cargar la lista");
    }

    const allUsers: UserList[] = await response.json();

    const filteredUsers = allUsers.filter(
      (user) => user.organizationId ===organizationId
    );

    return filteredUsers;
  }
}
