import { useEffect, useState } from "react";

interface AttendanceRecord {
  date: string;
  status: "Presente" | "Ausente";
  image: string | null;
}

interface AttendanceTableProps {
  records: AttendanceRecord[];
  showContent: boolean;
  attendancePercentage: number;
}

export default function AttendanceTable({ records, showContent, attendancePercentage }: AttendanceTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleSendAlert = () => {
    console.log('Enviando alerta por baja asistencia');
  };

  return (
    <div className="mt-6 sm:mt-8 border-t border-gray-200 pt-4 sm:pt-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Historial de Asistencia</h3>
        {attendancePercentage < 30 && (
          <button
            onClick={handleSendAlert}
            className="px-3 sm:px-4 py-1.5 sm:py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200 flex items-center gap-2 text-sm sm:text-base"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Enviar Alerta
          </button>
        )}
      </div>
      <div className="overflow-x-auto -mx-4 sm:mx-0">
        <div className="inline-block min-w-full align-middle">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {records.map((record, index) => (
                <tr 
                  key={index}
                  className={`transform transition-all duration-500 ease-out delay-${(index + 5) * 100}
                    ${showContent ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
                >
                  <td className="px-3 sm:px-4 py-2 sm:py-3 whitespace-nowrap text-sm text-gray-700">
                    {formatDate(record.date)}
                  </td>
                  <td className="px-3 sm:px-4 py-2 sm:py-3 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full
                      ${record.status === 'Presente' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'}`}
                    >
                      {record.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-4 py-2 sm:py-3 whitespace-nowrap">
                    <button
                      className="px-2 sm:px-3 py-1 text-xs sm:text-sm rounded-md transition-colors duration-200 bg-blue-100 text-blue-700 hover:bg-blue-200"
                    >
                      Mostrar Foto
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
} 