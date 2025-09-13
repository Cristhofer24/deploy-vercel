import React from 'react';

interface Props {
  text?: string;
  bg?: string;
  bgi?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

const RenderButton: React.FC<Props> = ({
  text = "Botón",
  bg = "bg-cyan-200",
  bgi = "bg-cyan-600",
  icon,
  onClick,
  disabled = false
}) => {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`${bg} text-center border w-48 rounded-lg h-14 relative text-cyan-800 text-lg font-semibold group ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      disabled={disabled}
    >
      <div
        className={`${bgi} cursor-pointer rounded-md h-12 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[184px] z-10 duration-500`}
      >
        {icon}
      </div>
      <p className="translate-x-2">{text}</p>
    </button>
  );
};

export default RenderButton;
