import { ListUsersHook } from '@/hooks/ListUserHook';
import React from 'react';
import UserGroupIcon from '@/icons/react/UserGroupIcon';
import StudentIcon from '@/icons/react/StudentIcon';

export default function UsersLog() {
  const { users, loading, error } = ListUsersHook();
  const totalUsers = users.length;
  const totalStudents = users.filter(u => u.role === 'STUDENT' && u.active).length;
  const totalTeachers = users.filter(u => u.role === 'TEACHER' && u.active).length;

  if (loading) {
    return <div className="p-4 text-gray-700">Cargando usuarios...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">Error: {error}</div>;
  }

  const cards = [
    {
      title: 'Usuarios Totales',
      value: totalUsers,
      subtitle: 'Total de usuarios registrados',
      icon: <UserGroupIcon className="w-7 h-7 text-gray-400" />,
      valueClass: 'text-black',
      iconBg: 'bg-gray-100'
    },
    {
      title: 'Estudiantes',
      value: totalStudents,
      subtitle: 'Estudiantes activos',
      icon: <StudentIcon className="w-7 h-7 text-blue-500" />,
      valueClass: 'text-blue-600',
      iconBg: 'bg-blue-50'
    },
    {
      title: 'Docentes',
      value: totalTeachers,
      subtitle: 'Docentes registrados',
      icon: <UserGroupIcon className="w-7 h-7 text-purple-500" />,
      valueClass: 'text-purple-600',
      iconBg: 'bg-purple-50'
    }
  ];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between border border-gray-200 rounded-2xl shadow-sm bg-white p-6 transition-transform duration-200 hover:scale-105 cursor-pointer"
          >
          <div className="flex flex-row justify-between items-start">
            <div>
              <div className="text-lg font-bold text-black mb-2">{card.title}</div>
              <div className={`text-4xl font-extrabold ${card.valueClass}`}>{card.value}</div>
              <div className="text-gray-500 text-base mt-2">{card.subtitle}</div>
            </div>
            <div className={`rounded-full p-2 ml-4 ${card.iconBg}`}>{card.icon}</div>
          </div>
        </div>
        ))}
      </div>
    </div>
  );
}