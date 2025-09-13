import Container from "@/components/ui/reusable-react/Container";
import ModalCamera from "@/components/ui/reusable-react/Modal-Camera";
import PhotoPreview from "@/components/ui/reusable-react/photoPreview";
import PhotoButtons from "@/components/ui/reusable-react/photoButtons";
import CompleteRegister from "./messages/CompleteRegister";
import { useState } from "react";
import { useUserData } from "@/hooks/useUserData";
import { usePhotoUpload } from "@/hooks/usePhotoUpload";
import type { StepsdataProps } from "@/types/interfaceSteps";

export default function StepPhoto({ onNext }: StepsdataProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); 

  const userData = useUserData();
  const {
    capturedImage,
    submitted,
    fileInputRef,
    handleCapture,
    handleFileUpload,
    handleRemoveImage,
    handleSubmit,
  } = usePhotoUpload(userData);

  const handleCaptureAndClose = (imageData: string) => {
    handleCapture(imageData);
    setIsModalOpen(false);
  };

  const handleSend = async () => {
    if (!capturedImage) return;
    setIsSubmitting(true);
    try {
      await handleSubmit(onNext);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      {submitted ? (
        <CompleteRegister />
      ) : (
        <div className="flex flex-col items-center gap-6 md:gap-8">
          <PhotoPreview image={capturedImage} onRemove={handleRemoveImage} />
          <PhotoButtons
            onTakePhoto={() => setIsModalOpen(true)}
            onUploadClick={() => fileInputRef.current?.click()}
            capturedImage={capturedImage}
            fileInputRef={fileInputRef}
            onFileChange={handleFileUpload}
          />
          <p className="mt-2 text-center text-sm text-gray-500">
            Debe subir o tomar una foto antes de continuar.
          </p>

          <button
            onClick={handleSend}
            disabled={!capturedImage || isSubmitting}
            className={`bg-greenSpark text-white py-2 px-4 rounded hover:bg-green-600 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSubmitting && (
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
              </svg>
            )}
            {isSubmitting ? 'Enviando...' : 'Enviar'}
          </button>
        </div>
      )}
      <ModalCamera open={isModalOpen} onClose={() => setIsModalOpen(false)} onCapture={handleCaptureAndClose} />
    </Container>
  );
}
