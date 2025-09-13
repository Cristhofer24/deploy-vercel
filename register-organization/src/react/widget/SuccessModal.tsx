import React, { useEffect, useState } from 'react';
import SuccesIcon from '../../icons/react/SuccesIcon';

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ 
  isOpen, 
  onClose, 
  title = "¡Éxito!",
  message = "Organización guardada con éxito."
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      // Pequeño delay para asegurar que el DOM esté listo
      setTimeout(() => setIsAnimating(true), 10);
    } else {
      setIsAnimating(false);
      // Esperar a que termine la animación antes de ocultar
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 bg-pixelBlack bg-opacity-80 flex items-center justify-center z-50 ${
      isAnimating ? 'animate-fade-in' : 'animate-fade-out'
    }`}>
      <div className={`max-w-md mx-4 shadow-2xl ${
        isAnimating ? 'animate-bounce-in' : 'animate-bounce-out'
      }`}>
        <div className="modal-content bg-pixelBlack p-8 rounded-lg">
          <div className="text-center">
            <div className={`mx-auto flex items-center justify-center w-16 h-16 rounded-full bg-green-500 mb-4 ${
              isAnimating ? 'animate-pulse-glow' : ''
            }`}>
              <SuccesIcon className="w-8 h-8 text-white" />
            </div>
            
            <h3 className={`text-lg font-semibold text-white mb-2 ${
              isAnimating ? 'animate-slide-in-up' : ''
            }`}>
              {title}
            </h3>
            
            <p className={`text-gray-300 mb-6 ${
              isAnimating ? 'animate-stagger-in' : ''
            }`}>
              {message}
            </p>
            
            <button
              onClick={onClose}
              className={`w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg ${
                isAnimating ? 'animate-slide-in-up' : ''
              } hover-scale`}
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
