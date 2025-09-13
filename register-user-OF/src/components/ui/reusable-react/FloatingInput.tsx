interface FloatingInputProps {
    id: string;
    type: string;
    children: React.ReactNode;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    disabled?: boolean;
    error?: boolean;
    onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  }
  
  const FloatingInput: React.FC<FloatingInputProps> = ({ id, type, children, value, onChange, required, disabled, error, onBlur }) => {
    return (
      <div className="relative w-full">
        <input
          type={type}
          id={id}
          value={value}
          onChange={onChange}
          className={`peer w-full px-4 pt-5 pb-2.5 text-base sm:text-lg text-pixelBlack bg-white border-2 rounded-lg focus:outline-none focus:ring-0 placeholder-transparent disabled:bg-gray-100 disabled:cursor-not-allowed ${
            error 
              ? 'border-red-500 focus:border-red-500' 
              : 'border-quantumGrey focus:border-greenSpark'
          }`}
          placeholder="placeholder" 
          required={required}
          disabled={disabled}
          onBlur={onBlur}
        />
        <label
          htmlFor={id}
          className={`absolute left-3 top-2 z-0 origin-[0] scale-75 transform bg-white px-1 text-sm transition-all
          peer-placeholder-shown:top-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:text-base
          peer-focus:top-2 peer-focus:scale-75 peer-focus:text-sm pointer-events-none
          peer-disabled:bg-gray-100 ${
            error 
              ? 'text-red-500 peer-placeholder-shown:text-red-400 peer-focus:text-red-500' 
              : 'text-gray-500 peer-placeholder-shown:text-gray-400 peer-focus:text-greenSpark'
          }`}
        >
          {children}
        </label>
      </div>
    );
  };
  
  export default FloatingInput;
  