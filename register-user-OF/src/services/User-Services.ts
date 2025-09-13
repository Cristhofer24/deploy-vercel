import type { CreateUserInput } from "@/types/User-Type";
import { config } from "@/config";

const API_URL = config.api.apiUrl;

export async function createUser(user: CreateUserInput): Promise<any> {
  try {
    const response = await fetch(`${API_URL}/users/save`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [config.headers.apiKeyHeader]: config.headers.apiKeyValue, 
      },
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Error al crear el usuario: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("❌ Error en crear usuario:", error);
    throw error;
  }
}
