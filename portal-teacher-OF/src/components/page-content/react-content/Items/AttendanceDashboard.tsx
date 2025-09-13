import { useState, useMemo, useEffect} from "react";
import ProgreesIcon from "@/icons/react/IconProgress";
import { useListAttendance } from "@/hooks/ListHookAttandance";
import ListHookCourse from "@/hooks/ListHookCourse";
import { ListUsersHook } from "@/hooks/ListUserHook";
import { getInstitutionId } from "@/utils/getInstitution";
import { apiAxios } from "@/services/apiAxios";
import { PieChart, Pie, Cell, Tooltip as RTooltip, Legend as RLegend } from "recharts";
import { config } from "@/config";
import ReactECharts from "echarts-for-react";
import * as echarts from "echarts";

const PIE_COLORS = ["#4ade80", "#f87171", "#facc15"];

export default function AttendanceDashboard() {
  const organizationId = getInstitutionId();
  const { courses, loading: loadingCourses, error: errorCourses } = ListHookCourse();
  const { users: allUsers } = ListUsersHook();
  const [selectedCourse, setSelectedCourse] = useState<string>("");
  const [alertThreshold, setAlertThreshold] = useState<number>(70);
  const filteredCourses = useMemo(() => {
    return courses.filter((c) => c.organizationId === organizationId);
  }, [courses, organizationId]);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((u) => u.organizationId === organizationId);
  }, [allUsers, organizationId]);

  const { attendance, loading, error } = useListAttendance({ courseId: selectedCourse });
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split("T")[0];
  const [filtroFecha, setFiltroFecha] = useState<"HOY" | "AYER" | "RANGO">("HOY");
  const [fdesde, setFdesde] = useState<string>(today);
  const [fhasta, setFhasta] = useState<string>(today);
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<"PRESENT" | "ABSENT" | "LATE" | null>(null);
  let fechaInicio = fdesde,
    fechaFin = fhasta;
  if (filtroFecha === "HOY") fechaInicio = fechaFin = today;
  else if (filtroFecha === "AYER") fechaInicio = fechaFin = yesterday;
  const { attendanceForDate, chartData, totalStudents, present, absent, late, pieData, presentPercentage, absentPercentage, latePercentage, filteredStudents, } = useMemo(() => {
    const filtered = attendance.filter(
      (a) =>
        (!selectedCourse || a.courseId === selectedCourse) &&
        a.date >= fechaInicio &&
        a.date <= fechaFin &&
        (`${a.firstName} ${a.lastName}`.toLowerCase().includes(search.toLowerCase()) || !search)
    );

    const groupByDate: Record<string, { date: string; PRESENT: number; ABSENT: number; LATE: number }> = {};
    for (const a of filtered) {
      if (!groupByDate[a.date]) groupByDate[a.date] = { date: a.date, PRESENT: 0, ABSENT: 0, LATE: 0 };
      groupByDate[a.date][a.status as "PRESENT" | "ABSENT" | "LATE"]++;
    }

    const chartData = Object.values(groupByDate).sort((a, b) => a.date.localeCompare(b.date));
    const total = filtered.length;
    const present = filtered.filter((a) => a.status === "PRESENT").length;
    const absent = filtered.filter((a) => a.status === "ABSENT").length;
    const late = filtered.filter((a) => a.status === "LATE").length;
    const presentPercentage = total ? Math.round((present / total) * 100) : 0;
    const absentPercentage = total ? Math.round((absent / total) * 100) : 0;
    const latePercentage = total ? Math.round((late / total) * 100) : 0;
    const pieData = [
      { name: "Presentes", value: present },
      { name: "Faltas", value: absent },
      { name: "Atrasos", value: late },
    ];

    return {
      attendanceForDate: filtered,
      chartData,
      totalStudents: total,
      present,
      absent,
      late,
      pieData,
      presentPercentage,
      absentPercentage,
      latePercentage,
      filteredStudents: selectedStatus ? filtered.filter((a) => a.status === selectedStatus) : [],
    };
  }, [JSON.stringify(attendance), selectedCourse, fechaInicio, fechaFin, search, selectedStatus]);

  const lowAttendanceList = useMemo(() => {
    if (!selectedCourse) return [];
    const stats: Record<
      string,
      { studentId: string; name: string; presentes: number; total: number }
    > = {};
    attendance
      .filter((a) => a.courseId === selectedCourse && a.date >= fechaInicio && a.date <= fechaFin)
      .forEach((a) => {
        if (!stats[a.studentId]) {
          stats[a.studentId] = {
            studentId: a.studentId,
            name: [a.firstName, a.lastName].filter(Boolean).join(" "),
            presentes: 0,
            total: 0,
          };
        }
        stats[a.studentId].total += 1;
        if (a.status === "PRESENT") stats[a.studentId].presentes += 1;
      });

    return Object.values(stats)
      .map((s) => {
        const email = filteredUsers.find((u) => u.userId === s.studentId)?.email ?? "";
        const porcentaje = s.total ? Math.round((s.presentes / s.total) * 100) : 0;
        return { ...s, porcentaje, email };
      })
      .filter((s) => s.porcentaje <= alertThreshold); 
  }, [attendance, selectedCourse, fechaInicio, fechaFin, filteredUsers, alertThreshold]);

  const [sendingAlerts, setSendingAlerts] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");
  const SEND_MAIL_URL = `/api/proxy/sendmail/mail/send`;
  const handleSendAlerts = async () => {
    if (lowAttendanceList.length === 0) return;
    setSendingAlerts(true);
    setAlertMsg("");
    try {
      const curso =
        filteredCourses.find((c) => c.courseId === selectedCourse)?.nameCourse || "Curso";

      for (const student of lowAttendanceList) {
        const htmlBody = `
        <h2 style="color:#b91c1c;">ALERTA DE ASISTENCIA EN ${curso.toUpperCase()}</h2>
        <p>Hola <b>${student.name}</b>,</p>
        <p>Tu porcentaje de asistencia en el curso <b>${curso}</b> del <b>${fechaInicio}</b> al <b>${fechaFin}</b> es:</p>
        <p style="font-size: 20px; color: #dc2626;"><b>${student.porcentaje}%</b></p>
        <p>Este mensaje se envía porque está por debajo del umbral configurado de <b>${alertThreshold}%</b>.</p>
        <p>Por favor, toma medidas para mejorar tu asistencia.</p>
      `;

        await fetch(SEND_MAIL_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            to: [student.email],
            subject: `Alerta de asistencia en ${curso}`,
            body: htmlBody,
          }),
        });
      }
      setAlertMsg("¡Alertas enviadas correctamente!");
    } catch (err) {
      setAlertMsg("Error al enviar las alertas. Intente de nuevo.");
    } finally {
      setSendingAlerts(false);
    }
  };

  const getMaxDate = () => today;
  const getMinDate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 10);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
      date.getDate()
    ).padStart(2, "0")}`;
  };

  const lineOption = useMemo(() => {
    const xData = chartData.map((d) => d.date);
    const presentData = chartData.map((d) => d.PRESENT ?? 0);
    const absentData = chartData.map((d) => d.ABSENT ?? 0);
    const lateData = chartData.map((d) => d.LATE ?? 0);

    return {
      color: ["#4ade80", "#f87171", "#facc15"],
      title: { text: "Tendencia de asistencia" },
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          label: { backgroundColor: "#6a7985" },
        },
      },
      legend: { data: ["Presentes", "Faltas", "Atrasos"] },
      toolbox: { feature: { saveAsImage: {} } },
      grid: { left: 16, right: 24, top: 48, bottom: 24, containLabel: true },
      xAxis: [
        {
          type: "category",
          boundaryGap: false,
          data: xData,
        },
      ],
      yAxis: [{ type: "value" }],
      series: [
        {
          name: "Presentes",
          type: "line",
          stack: "Total",
          smooth: true,
          lineStyle: { width: 0 },
          showSymbol: false,
          emphasis: { focus: "series" },
          areaStyle: {
            opacity: 0.8,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgb(128, 255, 165)" },
              { offset: 1, color: "rgb(1, 191, 236)" },
            ]),
          },
          data: presentData,
        },
        {
          name: "Faltas",
          type: "line",
          stack: "Total",
          smooth: true,
          lineStyle: { width: 0 },
          showSymbol: false,
          emphasis: { focus: "series" },
          areaStyle: {
            opacity: 0.8,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgb(0, 221, 255)" },
              { offset: 1, color: "rgb(77, 119, 255)" },
            ]),
          },
          data: absentData,
        },
        {
          name: "Atrasos",
          type: "line",
          stack: "Total",
          smooth: true,
          lineStyle: { width: 0 },
          showSymbol: false,
          label: { show: true, position: "top" },
          emphasis: { focus: "series" },
          areaStyle: {
            opacity: 0.8,
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgb(255, 191, 0)" },
              { offset: 1, color: "rgb(224, 62, 76)" },
            ]),
          },
          data: lateData,
        },
      ],
    };
  }, [chartData]);

  const [dynamicOption, setDynamicOption] = useState<any>(null);

  useEffect(() => {
    if (!chartData.length) return;

    const femaleData = chartData.map((d) => [d.PRESENT, d.ABSENT]);
    const maleData = chartData.map((d) => [d.PRESENT, d.LATE]);

    function calculateAverage(data: number[][], dim: number) {
      let total = 0;
      for (let i = 0; i < data.length; i++) total += data[i][dim];
      return total / (data.length || 1);
    }

    const scatterOption = {
      xAxis: { scale: true, name: "Asistencias" },
      yAxis: { scale: true, name: "Faltas/Atrasos" },
      series: [
        {
          type: "scatter",
          id: "female",
          dataGroupId: "female",
          universalTransition: { enabled: true },
          data: femaleData,
        },
        {
          type: "scatter",
          id: "male",
          dataGroupId: "male",
          universalTransition: { enabled: true },
          data: maleData,
        },
      ],
    };

    const barOption = {
      xAxis: { type: "category", data: ["Presentes vs Atrasos", "Presentes vs Faltas"] },
      yAxis: {},
      series: [
        {
          type: "bar",
          id: "total",
          data: [
            { value: calculateAverage(maleData, 0), groupId: "male" },
            { value: calculateAverage(femaleData, 0), groupId: "female" },
          ],
          universalTransition: { enabled: true },
        },
      ],
    };

    let currentOption: any = scatterOption; 
    setDynamicOption(currentOption);

    const interval = setInterval(() => {
      currentOption = currentOption === scatterOption ? barOption : scatterOption;
      setDynamicOption(currentOption);

    }, 2000);

    return () => clearInterval(interval);
  }, [chartData]);

  if (loading || loadingCourses) return <div>Cargando asistencia...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (errorCourses) return <div className="text-red-500">{errorCourses}</div>;

  const thresholdOptions = Array.from({ length: 20 }, (_, i) => (i + 1) * 5);

  return (
    <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-8">
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Curso */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition">
          <label htmlFor="course" className="block text-lg font-bold text-gray-900 mb-2">
            Curso
          </label>
          <select
            id="course"
            value={selectedCourse}
            onChange={(e) => {
              setSelectedCourse(e.target.value);
              setSelectedStatus(null);
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Selecciona un curso</option>
            {courses.map((course) => (
              <option key={course.courseId} value={course.courseId}>
                {course.nameCourse}
              </option>
            ))}
          </select>
        </div>

        {/* Probabilidad de Inasistencia */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition">
          <label htmlFor="threshold" className="block text-lg font-bold text-gray-900 mb-2">
            Probabilidad de inasistencia (%)
          </label>
          <select
            id="threshold"
            value={alertThreshold}
            onChange={(e) => setAlertThreshold(parseInt(e.target.value, 10))}
            disabled={filtroFecha !== "RANGO"}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${filtroFecha !== "RANGO"
                ? "bg-gray-100 text-gray-500 cursor-not-allowed border-gray-200"
                : "border-gray-300"
              }`}
          >
            {thresholdOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}%
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-gray-500">
            Muestra en alertas a quienes tengan asistencia ≤ {alertThreshold}% (solo en RANGO).
          </p>
        </div>
      </div>

      {/* Filtro de fecha */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 hover:shadow-md transition mb-6">
        <label className="block text-lg font-bold text-gray-900 mb-2">Fecha</label>
        <div className="flex flex-wrap gap-4 items-center">
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              checked={filtroFecha === "HOY"}
              onChange={() => {
                setFiltroFecha("HOY");
                setFdesde(today);
                setFhasta(today);
              }}
              className="mr-2"
            />
            Hoy
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              checked={filtroFecha === "AYER"}
              onChange={() => {
                setFiltroFecha("AYER");
                setFdesde(yesterday);
                setFhasta(yesterday);
              }}
              className="mr-2"
            />
            Ayer
          </label>
          <label className="flex items-center cursor-pointer">
            <input
              type="radio"
              checked={filtroFecha === "RANGO"}
              onChange={() => setFiltroFecha("RANGO")}
              className="mr-2"
            />
            Rango
          </label>
          {filtroFecha === "RANGO" && (
            <div className="flex items-center gap-2">
              <input
                type="date"
                value={fdesde}
                onChange={(e) => setFdesde(e.target.value)}
                max={fhasta}
                min={getMinDate()}
                className="px-2 py-1 border border-gray-300 rounded-md shadow-sm"
              />
              <span>a</span>
              <input
                type="date"
                value={fhasta}
                onChange={(e) => setFhasta(e.target.value)}
                min={fdesde}
                max={getMaxDate()}
                className="px-2 py-1 border border-gray-300 rounded-md shadow-sm"
              />
            </div>
          )}
        </div>
      </div>

      {/* Tarjetas resumen mejoradas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {[
          {
            title: "Asistencia",
            percentage: presentPercentage,
            total: present,
            label: "Presentes",
            color: "from-green-400 via-emerald-500 to-green-600",
            bgColor: "bg-gradient-to-br from-green-50 to-emerald-100",
            textColor: "text-green-600",
            onClick: () => setSelectedStatus("PRESENT"),
          },
          {
            title: "Inasistencia",
            percentage: absentPercentage,
            total: absent,
            label: "Ausentes",
            color: "from-red-400 via-rose-500 to-red-600",
            bgColor: "bg-gradient-to-br from-red-50 to-rose-100",
            textColor: "text-red-600",
            onClick: () => setSelectedStatus("ABSENT"),
          },
          {
            title: "Tarde",
            percentage: latePercentage,
            total: late,
            label: "Atrasados",
            color: "from-amber-400 via-yellow-500 to-orange-500",
            bgColor: "bg-gradient-to-br from-yellow-50 to-amber-100",
            textColor: "text-yellow-600",
            onClick: () => setSelectedStatus("LATE"),
          },
        ].map((stat, index) => (
          <div
            key={index}
            onClick={stat.onClick}
            className="group relative cursor-pointer"
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-gray-200/50 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:scale-105">
              {/* Efecto de brillo */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
              {/* Encabezado */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800">{stat.title}</h3>
                <span className="text-sm text-gray-500">Total: {totalStudents}</span>
              </div>

              {/* Porcentaje con círculo */}
              <div className="flex items-center justify-center mb-4">
                <div className="relative w-32 h-32">
                  <ProgreesIcon attendancePercentage={stat.percentage} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-gray-800">
                      {stat.percentage}%
                    </span>
                    <span className="text-sm text-gray-500">{stat.label}</span>
                  </div>
                </div>
              </div>
              {/* Total */}
              <div className="text-center">
                <p className={`text-sm font-semibold ${stat.textColor}`}>
                  {stat.total} estudiantes
                </p>
              </div>
              {/* Barra inferior animada */}
              <div className="relative mt-6">
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-3 rounded-full bg-gradient-to-r ${stat.color} transition-all duration-1000 ease-out shadow-lg`}
                    style={{ width: `${stat.percentage}%` }}
                  ></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Alertas por umbral (solo en RANGO) */}
      {selectedCourse && filtroFecha === "RANGO" && lowAttendanceList.length > 0 && (
        <div className="my-8 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-red-200/50 hover:shadow-2xl transition-all duration-500">
          {/* Header */}
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
            <h3 className="text-xl sm:text-2xl font-bold text-red-700 uppercase">
              Alerta baja asistencia en la materia{" "}
              {courses.find((c) => c.courseId === selectedCourse)?.nameCourse?.toUpperCase()}
            </h3>
          </div>
          {/* Texto de explicación */}
          <p className="mb-4 text-gray-700">
            Estudiantes con asistencia <b>≤ {alertThreshold}%</b> en el rango del{" "}
            <b>{fechaInicio}</b> al <b>{fechaFin}</b>:
          </p>
          {/* Tabla */}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-red-50/50 rounded-xl shadow-md">
              <thead>
                <tr className="bg-red-100/60">
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Nombre</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Email</th>
                  <th className="px-4 py-3 text-left font-bold text-gray-800">Porcentaje</th>
                </tr>
              </thead>
              <tbody>
                {lowAttendanceList.map((s, idx) => (
                  <tr
                    key={s.studentId}
                    className={`hover:bg-red-50 transition-colors ${idx % 2 ? "bg-white/40" : ""}`}
                  >
                    <td className="px-4 py-2">{s.name}</td>
                    <td className="px-4 py-2">{s.email}</td>
                    <td className="px-4 py-2 font-bold text-red-600">{s.porcentaje}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Botón de acción */}
          <button
            disabled={sendingAlerts}
            onClick={handleSendAlerts}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 disabled:from-red-300 disabled:to-pink-300 disabled:cursor-not-allowed"
          >
            {sendingAlerts ? "Enviando..." : "🚨 Enviar alertas"}
          </button>

          {/* Mensaje de estado */}
          {alertMsg && (
            <div
              className={`mt-4 text-base font-semibold ${alertMsg.startsWith("¡") ? "text-green-600" : "text-red-600"
                }`}
            >
              {alertMsg}
            </div>
          )}
        </div>
      )}

      {/* Gráficos */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        {/* Gráfico de tendencia (Apache ECharts) */}
        <div className="w-full h-72 mt-8 shadow-2xl bg-white rounded-2xl flex items-center justify-center px-3">
          <ReactECharts option={lineOption} notMerge={true} lazyUpdate={true} style={{ width: "100%", height: "90%" }} />
        </div>
        {/* Pie de distribución */}
        <div className="bg-white p-4 rounded-xl shadow-2xl flex flex-col items-center justify-center min-w-[300px]">
          <h3 className="text-lg font-semibold text-center mb-2">Distribución de estados</h3>
          <PieChart width={250} height={320}>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <RTooltip
              formatter={(value: number, name: string) => {
                const total = pieData.reduce((sum, entry) => sum + entry.value, 0);
                const percent = total ? ((value as number) / total) * 100 : 0;
                return [`${value} estudiantes (${percent.toFixed(1)}%)`, name];
              }}
            />
            <RLegend verticalAlign="bottom" iconType="circle" align="center" />
          </PieChart>
        </div>
      </div>
      {/* 🔹 Nuevo gráfico dinámico */}
      <div className="w-full h-96 mt-8 shadow-2xl bg-white rounded-2xl flex items-center justify-center px-3">
        {dynamicOption ? (
          <ReactECharts option={dynamicOption} style={{ width: "100%", height: "90%" }} />
        ) : (
          <span className="text-gray-400">No hay datos para mostrar</span>
        )}
      </div>
      {/* Modal de detalle */}
      {selectedStatus && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg p-3 sm:p-6 w-full max-w-[95vw] sm:max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800">
                Estudiantes {selectedStatus === "PRESENT" ? "Presentes" : selectedStatus === "ABSENT" ? "Ausentes" : "Inasistencia"}
              </h2>
              <button onClick={() => setSelectedStatus(null)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                    <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">ID Estudiante</th>
                    <th className="px-2 sm:px-4 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {attendanceForDate
                    .filter((s) => s.status === selectedStatus)
                    .map((student) => (
                      <tr key={student.attendanceId}>
                        <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-900">
                          {student.firstName} {student.lastName}
                        </td>
                        <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-500">{student.studentId}</td>
                        <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm">{student.status}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
