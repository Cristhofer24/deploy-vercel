import { useRef, useState } from "react";
import { uploadFileToS3WithProgress } from "@/pages/api/upload";
import type { FacialImagePayload } from "@/types/Image-Type";
import { saveFacialImage } from "@/services/Image-services";
import { getFacialEmbeddingWithProgress } from "@/services/ServicesEmbedding";

export function usePhotoUpload(userData: { id: string; firstName: string; lastName: string } | null) {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState<{
    upload: number;
    embedding: number;
    save: number;
  }>({ upload: 0, embedding: 0, save: 0 });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = (imageData: string) => {
    setCapturedImage(imageData);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleRemoveImage = () => {
    setCapturedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCapturedImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  function base64ToFile(base64: string, fileName: string, mimeType: string) {
    const arr = base64.split(",");
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], fileName, { type: mimeType });
  }
  const handleSubmit = async (onSuccess: () => void) => {
    if (!capturedImage || !userData) return;
    setIsProcessing(true);
    setProgress({ upload: 0, embedding: 0, save: 0 });
    try {
      const mimeMatch = capturedImage.match(/data:(.*);base64,/);
      const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";
      const extension = mimeType.split("/")[1] ?? "jpg";
      const firstInitial = userData.firstName[0]?.toUpperCase() ?? "X";
      const lastInitial = userData.lastName[0]?.toUpperCase() ?? "X";
      const fileName = `${firstInitial}${lastInitial}-${userData.id}.${extension}`;
      const file = base64ToFile(capturedImage, fileName, mimeType);
      const [url, embedding] = await Promise.all([
        uploadFileToS3WithProgress(file, (uploadProgress) => {
          setProgress(prev => ({ ...prev, upload: uploadProgress }));
        }),

        getFacialEmbeddingWithProgress(file, (embeddingProgress) => {
          setProgress(prev => ({ ...prev, embedding: embeddingProgress }));
        })
      ]);

      if (!embedding) throw new Error("No se pudo obtener el embedding de la imagen");

      setProgress(prev => ({ ...prev, save: 50 }));
      const payload: FacialImagePayload = {
        s3ImageKey: url,
        uploadDate: new Date().toISOString(),
        facialFeatures: embedding,
        primary: true,
        user: {
          userId: userData.id,
        },
      };

      await saveFacialImage(payload);
      setProgress(prev => ({ ...prev, save: 100 }));
      localStorage.clear();
      setSubmitted(true);
      onSuccess();
    } catch (error) {
      console.error("Error subiendo archivo:", error);

      const errorMessage = error instanceof Error ? error.message : "Error al subir la imagen, intenta de nuevo.";
      alert(errorMessage);
    } finally {
      setIsProcessing(false);
      setTimeout(() => {
        setProgress({ upload: 0, embedding: 0, save: 0 });
      }, 2000);
    }
  };

  const cancelProcessing = () => {
    setIsProcessing(false);
    setProgress({ upload: 0, embedding: 0, save: 0 });
  };

  return {
    capturedImage,
    submitted,
    isProcessing,
    progress,
    fileInputRef,
    handleCapture,
    handleFileUpload,
    handleRemoveImage,
    handleSubmit,
    cancelProcessing,
  };
}
