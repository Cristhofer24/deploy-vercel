import ProgreesIcon from "@/icons/react/IconProgress";
import type { UserList } from "@/type/User-interface";
import { useEffect, useState } from "react";
import AttendanceTable from "@/components/page-content/react-content/Table/AttendanceTable";

interface ModalInfoProps {
  isOpen: boolean;
  onClose: () => void;
  student: UserList | null;
}

const attendanceHistory = [
  { date: "2024-03-20", status: "Presente" as const, image: "https://via.placeholder.com/40" },
  { date: "2024-03-19", status: "Ausente" as const, image: null },
  { date: "2024-03-18", status: "Presente" as const, image: "https://via.placeholder.com/40" },
  { date: "2024-03-17", status: "Presente" as const, image: "https://via.placeholder.com/40" },
];

export default function ModalInfo({ isOpen, onClose, student }: ModalInfoProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showContent, setShowContent] = useState(false);


  const attendancePercentage = 100 - 80;

  useEffect(() => {
    if (isOpen) {
      setIsMounted(true);
      setTimeout(() => setIsVisible(true), 10);
      setTimeout(() => setShowContent(true), 200);
    } else {
      setShowContent(false);
      setIsVisible(false);
      setTimeout(() => setIsMounted(false), 300);
    }
  }, [isOpen]);

  if (!isMounted || !student) return null;

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const getFullName = (student: UserList) => {
    const parts = [
      student.firstName,
      student.middleName,
      student.lastName,
      student.secondLastName
    ].filter(Boolean);
    return parts.join(' ');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div
      className={`fixed inset-0 bg-black transition-opacity duration-300 ease-in-out flex items-center justify-center z-50 p-4
        ${isVisible ? 'bg-opacity-50' : 'bg-opacity-0'}`}
    >
      <div
        className={`bg-white rounded-lg p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all duration-300 ease-out
          ${isVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-8 opacity-0'}`}
      >
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Información del Estudiante</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none transition-colors duration-200"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 sm:gap-6">

          <div
            className={`flex-shrink-0 transform transition-all duration-500 ease-out
              ${showContent ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                {getInitial(getFullName(student))}
              </span>
            </div>
          </div>
          <div className="flex-grow space-y-3 sm:space-y-4 text-center md:text-left">
            <div className="space-y-3 sm:space-y-4">
              <h3
                className={`text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 transform transition-all duration-500 ease-out delay-100
                  ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                {getFullName(student)}
              </h3>
              <div className="space-y-2 sm:space-y-3">
                <div
                  className={`transform transition-all duration-500 ease-out delay-200
                    ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                >
                  <span className="text-sm font-medium text-gray-500">Correo del Estudiante</span>
                  <p className="text-gray-700 break-words">{student.email}</p>
                </div>
                <div
                  className={`transform transition-all duration-500 ease-out delay-300
                    ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                >
                  <span className="text-sm font-medium text-gray-500">Correo del Representante</span>
                  <p className="text-gray-700 break-words">{student.representativeEmail}</p>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`flex-shrink-0 transform transition-all duration-500 ease-out delay-200
              ${showContent ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
          >
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32">
              <ProgreesIcon attendancePercentage={attendancePercentage} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl sm:text-3xl font-bold text-gray-800">{attendancePercentage}%</span>
                <span className="text-xs sm:text-sm text-gray-500">Asistencia</span>
              </div>
            </div>
          </div>
        </div>

        <AttendanceTable
          records={attendanceHistory}
          showContent={showContent}
          attendancePercentage={attendancePercentage}
        />

        <div
          className={`mt-6 sm:mt-8 flex justify-end transform transition-all duration-500 ease-out delay-400
            ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
        >
          <button
            onClick={onClose}
            className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
