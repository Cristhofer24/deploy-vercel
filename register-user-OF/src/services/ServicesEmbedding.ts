export async function getFacialEmbedding(imageFile: File): Promise<number[] | null> {
  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    // Use the proxy endpoint instead of direct API call to avoid CORS issues
    const response = await fetch("/api/embedding", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error al obtener el embedding:", response.status, errorData);

      if (response.status === 413) {
        throw new Error("La imagen es demasiado grande. Usa una imagen más pequeña.");
      } else if (response.status === 422) {
        throw new Error("Formato de imagen no válido. Usa JPG, PNG o WebP.");
      } else if (response.status >= 500) {
        throw new Error("Error del servidor. Intenta más tarde.");
      } else {
        throw new Error(`Error ${response.status}: ${errorData.message || 'Error desconocido'}`);
      }
    }

    const data = await response.json();

    if (!data.embeddings || !Array.isArray(data.embeddings) || data.embeddings.length === 0) {
      throw new Error("No se pudo extraer el embedding facial de la imagen.");
    }

    return data.embeddings[0];
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    console.error("Error en la solicitud de la API de embedding", error);
    throw new Error("Error inesperado al procesar la imagen.");
  }
}

/**
 * Función optimizada para obtener embedding con progreso
 * @param imageFile Archivo de imagen
 * @param onProgress Callback de progreso (opcional)
 * @returns Array de números del embedding
 */
export async function getFacialEmbeddingWithProgress(
  imageFile: File,
  onProgress?: (progress: number) => void
): Promise<number[] | null> {
  if (onProgress) {
    const fileSize = imageFile.size;
    const progressSteps = Math.min(Math.ceil(fileSize / (1024 * 1024)), 10);

    let currentStep = 0;
    const progressInterval = setInterval(() => {
      currentStep++;
      const progress = Math.min((currentStep / progressSteps) * 100, 90);
      onProgress(progress);

      if (currentStep >= progressSteps) {
        clearInterval(progressInterval);
      }
    }, 200);
  }

  try {
    const result = await getFacialEmbedding(imageFile);

    if (onProgress) {
      onProgress(100);
    }

    return result;
  } catch (error) {
    if (onProgress) {
      onProgress(0);
    }
    throw error;
  }
}
