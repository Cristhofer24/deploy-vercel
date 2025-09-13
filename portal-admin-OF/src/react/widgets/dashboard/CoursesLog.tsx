import React from 'react';
import useCourses from '@/hooks/UseLoadCourse';
import BookIcon from '@/icons/react/BookIcon';

export default function CoursesLog() {
  const { courses, loading, error } = useCourses();
  const totalCourses = courses.length;
  const activeCourses = courses.filter(c => c.active !== false).length;
  const completedCourses = courses.filter(c => c.active === false).length;

  if (loading) {
    return <div className="p-4 text-gray-700">Cargando cursos...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600">Error: {error}</div>;
  }

  const cards = [
    {
      title: 'Total de Cursos',
      value: totalCourses,
      subtitle: 'Cursos registrados en la plataforma',
      icon: <BookIcon className="w-7 h-7 text-gray-400" />,
      valueClass: 'text-black',
      iconBg: 'bg-gray-100',
    },
    {
      title: 'Cursos Activos',
      value: activeCourses,
      subtitle: 'Cursos en funcionamiento',
      icon: <BookIcon className="w-7 h-7 text-green-500" />,
      valueClass: 'text-green-600',
      iconBg: 'bg-green-50',
    },
    {
      title: 'Cursos Completados',
      value: completedCourses,
      subtitle: 'Cursos finalizados',
      icon: <BookIcon className="w-7 h-7 text-blue-500" />,
      valueClass: 'text-blue-600',
      iconBg: 'bg-blue-50',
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
