import CameraIcon from '@/icons/icons-react/CameraIcon';
import CloseIcon from '@/icons/icons-react/closeIcon';
import ReloadIcon from '@/icons/icons-react/RelaodIcon';
import React, { useState } from 'react';

interface ModalCameraProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onCapture?: (imageData: string) => void;
}

export default function ModalCamera({ open, onClose, onCapture }: ModalCameraProps) {
  const [loading, setLoading] = useState(false);
  const [stream, setStream] = React.useState<MediaStream | null>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (open) {
      startCamera();
    }

    return () => {
      stopCamera();
    };
  }, [open]);

  const startCamera = async () => {
    setLoading(true);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    } finally {
      setLoading(false);
    }
  };

  const stopCamera = () => {
    const currentStream = videoRef.current?.srcObject as MediaStream;
    if (currentStream) {
      currentStream.getTracks().forEach(track => track.stop());
    }
    setStream(null);
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  };

  const handleClose = () => {
    stopCamera();
    onClose();
  };

  const captureImage = () => {
    if (videoRef.current && onCapture) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        onCapture(imageData);
        stopCamera();
      }
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-4 w-full max-w-2xl">
        <div className="flex justify-end items-center mb-4">

          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="relative">
          {loading && (
            <div className="absolute inset-0 flex justify-center items-center bg-white bg-opacity-90 z-10">
              <ReloadIcon className="w-10 h-10 text-gray-500 animate-spin" />
            </div>
          )}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            className="w-full rounded-lg"
          >
            <track kind="captions" srcLang="en" label="camera stream" />
          </video>

          <div className="mt-4 flex justify-center gap-4">
            <button
              onClick={captureImage}
              className="group bg-red-500 text-white rounded-full hover:bg-red-600 p-4 transition-all"
            >
              <CameraIcon className="w-8 h-8 text-cincWhite transition-all group-hover:scale-125" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 