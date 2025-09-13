import { getInstitutionId } from "@/utils/getInstitution";
import type { IuserList } from "@/type/interfaces";
import type { UserList } from "@/type/User-interface";
import { apiAxios } from "@/services/apiAxios";

export class ListUser implements IuserList {
  async getAllUsers(): Promise<UserList[]> {
    try {
      // ✅ usamos apiAxios y la ruta corregida
      const res = await apiAxios.get<UserList[]>("/api/proxy/users/users/all", {
        headers: {
          "Content-Type": "application/json",
          "api-key": import.meta.env.API_KEY || "",
          Authorization: `Bearer ${localStorage.getItem("auth_token") || ""}`,
        },
      });

      const data = res.data;
      const organizationId = getInstitutionId();

      // ✅ filtramos por organización
      return data.filter((user) => user.organizationId === organizationId);
    } catch (error: any) {
      throw new Error(
        `Error al cargar la lista de usuarios: ${error?.message || error}`
      );
    }
  }
}
