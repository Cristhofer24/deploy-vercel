import React from 'react';

interface ProgreesIconProps {
    className?: string;
    attendancePercentage: number;
}

const ProgreesIcon: React.FC<ProgreesIconProps> = ({ className = "", attendancePercentage }) => {
    const getProgressColor = (percentage: number) => {
        if (percentage < 30) return "#EF4444"; // rojo
        if (percentage < 70) return "#F59E0B"; // amarillo
        return "#3B82F6"; // azul
    };

    return (
        <svg className="w-full h-full" viewBox="0 0 100 100">
        {/* Círculo de fondo */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="#E5E7EB"
          strokeWidth="8"
        />
        {/* Círculo de progreso */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={getProgressColor(attendancePercentage)}
          strokeWidth="8"
          strokeDasharray={`${attendancePercentage * 2.83} 283`}
          strokeLinecap="round"
          transform="rotate(-90 50 50)"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
    );
};

export default ProgreesIcon;
