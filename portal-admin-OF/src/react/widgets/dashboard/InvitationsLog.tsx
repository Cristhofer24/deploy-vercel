import UseInvitations from '@/hooks/UseInvitations';
import EmailIcon from '@/icons/react/EmailIcon';
import TimeIcon from '@/icons/react/TimeIcon';
import {LineChart, Line,XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer} from 'recharts';

export default function InvitationsLog() {
  const { statusCount, loading, error } = UseInvitations();

  if (loading) return <div className="p-4">Cargando invitaciones...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  const totalInvitations =
    statusCount.PENDING +
    statusCount.SENT +
    statusCount.ERROR +
    statusCount.EXPIRED;
  const totalErrorExpired = statusCount.ERROR + statusCount.EXPIRED;

  const cards = [
    {
      title: 'Total Invitaciones',
      value: totalInvitations,
      subtitle: 'Total de invitaciones',
      icon: <EmailIcon className="w-6 h-6 text-gray-500" />,
      valueClass: 'text-black',
      iconBg: 'bg-gray-100',
      border: 'border-gray-200'
    },
    {
      title: 'Pendientes',
      value: statusCount.PENDING,
      subtitle: 'Cargadas, no enviadas',
      icon: <TimeIcon className="w-6 h-6 text-yellow-600" />,
      valueClass: 'text-yellow-700',
      iconBg: 'bg-yellow-50',
      border: 'border-yellow-200'
    },
    {
      title: 'Enviadas',
      value: statusCount.SENT,
      subtitle: 'Tokens enviados',
      icon: <EmailIcon className="w-6 h-6 text-green-600" />,
      valueClass: 'text-green-600',
      iconBg: 'bg-green-50',
      border: 'border-green-200'
    },
    {
      title: 'Error/Expiradas',
      value: totalErrorExpired,
      subtitle: `${statusCount.ERROR} errores, ${statusCount.EXPIRED} expiradas`,
      icon: (
        <span className="w-6 h-6 text-red-500 flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        </span>
      ),
      valueClass: 'text-red-600',
      iconBg: 'bg-red-50',
      border: 'border-red-200'
    }
  ];

  const chartData = [
    { name: 'Total', value: totalInvitations },
    { name: 'Pendientes', value: statusCount.PENDING },
    { name: 'Enviadas', value: statusCount.SENT },
    { name: 'Error', value: totalErrorExpired },
  ];

  return (
    <div className="w-full">
      <div
        className="
          grid gap-4
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-4
          mb-4
        "
      >
        {cards.map((card, idx) => (
          <div
            key={idx}
            className={`
              flex flex-col justify-between
              border ${card.border}
              rounded-2xl shadow-sm bg-white p-6
              transition-transform duration-200 hover:scale-105 cursor-pointer
            `}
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

      <div className="w-full h-72 mt-8 bg-white rounded-2xl shadow-sm flex items-center justify-center">
        <ResponsiveContainer width="95%" height="90%">
          <LineChart data={chartData} margin={{ top: 16, right: 32, left: 16, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="value" stroke="#3b82f6" activeDot={{ r: 8 }} name="Invitaciones" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
