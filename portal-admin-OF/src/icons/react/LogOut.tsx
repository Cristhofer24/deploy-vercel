interface LogOutProps {
    className?: string;
    size?: number;
    color?: string;
  }
  
  export default function LogOut({ 
    className = "w-6 h-6", 
    size = 24,
    color = "currentColor"
  }: LogOutProps) {
    return (
      <svg 
        className={className}
        aria-hidden="true" 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        fill="none" 
        viewBox="0 0 24 24"
      >
        <path 
          stroke={color}
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth="2" 
          d="M16 12H4m12 0-4 4m4-4-4-4m3-4h2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-2"
        />
      </svg>
    );
  }
  