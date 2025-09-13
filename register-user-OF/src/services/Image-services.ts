import { config } from "@/config";
import type { FacialImagePayload } from "@/types/Image-Type";

export async function saveFacialImage(payload: FacialImagePayload): Promise<void> {
  const response = await fetch(`${config.api.apiUrl}/facialImage/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      [config.headers.apiKeyHeader]: config.headers.apiKeyValue, // 🔑 api-key agregado
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let errorMessage = "Error desconocido";

    try {
      const errorData = await response.json();
      errorMessage = errorData.message || response.statusText;
    } catch {
      errorMessage = response.statusText;
    }

    throw new Error(`Error al guardar imagen facial: ${errorMessage}`);
  }
}
