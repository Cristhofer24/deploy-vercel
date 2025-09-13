import HidePasswordIcon from '@/icons/react/HidePasswordIcon';
import ShowPasswordIcon from '@/icons/react/ShowPasswordIcon';
import React, { useState } from 'react';


interface InputComponentProps {
  type: string;
  placeholder: string;
  icon: React.ReactNode;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputComponent: React.FC<InputComponentProps> = ({ type, placeholder, icon, name, value, onChange, error }) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Función para manejar el input de teléfono (solo números y caracteres de teléfono)
  const handlePhoneInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // Solo permitir números, espacios, +, -, (, )
    const phoneRegex = /^[\d\s+\-()]*$/;
    if (phoneRegex.test(value)) {
      onChange(e);
    }
  };

  // Función para manejar el keypress y prevenir caracteres no permitidos en teléfono
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const isPhoneField = type === 'tel' || name.toLowerCase().includes('phone');
    if (isPhoneField) {
      // Permitir teclas de control (backspace, delete, tab, etc.)
      if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Tab' || e.key === 'Enter' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        return;
      }
      // Solo permitir números y caracteres de teléfono
      const allowedChars = /[\d\s+\-()]/;
      if (!allowedChars.test(e.key)) {
        e.preventDefault();
      }
    }
  };

  return (
    <div className="mb-4">
      <div className={`flex items-center border rounded-lg p-2 ${error ? 'border-red-500' : 'border-gray-300'}`}>
        <div className="mr-2">
          {icon}
        </div>
        <input
          type={type === 'password' && showPassword ? 'text' : type}
          placeholder={placeholder}
          name={name}
          value={value}
          onChange={type === 'tel' || name.toLowerCase().includes('phone') ? handlePhoneInput : onChange}
          onKeyPress={handleKeyPress}
          className="w-full border-none focus:outline-none rounded-lg text-sm"
        />
        {type === 'password' && (
          <div onClick={togglePasswordVisibility} className="cursor-pointer ml-2 select-none">
            {showPassword ? <HidePasswordIcon className="w-6 h-6 text-pixelBlack/75" /> : <ShowPasswordIcon className="w-6 h-6 text-pixelBlack/75" />}
          </div>
        )}
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>
      )}
    </div>
  );
};

export default InputComponent;
