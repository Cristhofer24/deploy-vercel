import FloatingInput from "@/components/page-content/ui/ui-react/FloatingInput";
import RenderFloatingSelect from "@/components/page-content/ui/ui-react/RederFloatingSelect";
import { useState, useMemo, useEffect } from "react";
import RenderButton from "@/components/page-content/ui/ui-react/Button";
import FileExport from "@/icons/react/FileExport";
import * as XLSX from 'xlsx';
import { useListAttendance } from "@/hooks/ListHookAttandance";
import type { Attendance } from "@/type/AttandanceIterface";
import ListHookCourse from "@/hooks/ListHookCourse";
import type { Course } from "@/type/InterfaceCourse";
import { config } from "@/config";

type ModalProps = {
    show: boolean;
    onClose: () => void;
    children: React.ReactNode;
};

function Modal({ show, onClose, children }: ModalProps) {
    if (!show) return null;
    return (
        <div className="fixed z-40 inset-0 bg-black/40 flex items-center justify-center">
            <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 relative">
                <button
                    className="absolute right-4 top-4 text-lg font-bold"
                    onClick={onClose}
                >
                    ×
                </button>
                {children}
            </div>
        </div>
    );
}

const today = new Date();
const todayISO = today.toISOString().split('T')[0];
const yesterdayISO = new Date(today.getTime() - 86400000).toISOString().split('T')[0];

export default function StudentReport() {
    const { attendance, loading, error } = useListAttendance();
    const { courses } = ListHookCourse();
    const [selectedCourse, setSelectedCourse] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [showExportMenu, setShowExportMenu] = useState(false);
    const [dateType, setDateType] = useState("HOY");
    const [fDesde, setFDesde] = useState(todayISO);
    const [fHasta, setFHasta] = useState(todayISO);
    const [showProbTotalModal, setShowProbTotalModal] = useState(false);
    const [probTotalCourse, setProbTotalCourse] = useState("");
    const [probTotalFrom, setProbTotalFrom] = useState(todayISO);
    const [probTotalTo, setProbTotalTo] = useState(todayISO);
    const [probTotalAttendance, setProbTotalAttendance] = useState<any[]>([]);
    const [probTotalData, setProbTotalData] = useState<any[]>([]);
    const [probTotalLoading, setProbTotalLoading] = useState(false);
    const [probTotalMsg, setProbTotalMsg] = useState("");
    const [probTotalFilter, setProbTotalFilter] = useState("");
    const courseOptions = useMemo(() => [
        { value: "", label: "Seleccionar curso", selected: false },
        ...courses.map((course: Course) => ({
            value: course.courseId,
            label: course.nameCourse,
            selected: false,
        }))
    ], [courses]);
    const courseNameMap = useMemo(() => {
        const map = new Map<string, string>();
        courses.forEach((c) => map.set(c.courseId, c.nameCourse));
        return map;
    }, [courses]);
    const calculateAttendancePercentage = (studentId: string) => {
        if (!selectedCourse) return 0;
        let desde = fDesde, hasta = fHasta;
        if (dateType === "HOY") desde = hasta = todayISO;
        if (dateType === "AYER") desde = hasta = yesterdayISO;
        const studentRecords = attendance.filter(a =>
            a.studentId === studentId &&
            a.courseId === selectedCourse &&
            a.date >= desde &&
            a.date <= hasta
        );
        if (studentRecords.length === 0) return 0;
        const presentCount = studentRecords.filter(a => a.status === "PRESENT").length;
        return Math.round((presentCount / studentRecords.length) * 100);
    };
    const uniqueStudentsWithAttendance = useMemo(() => {
        const uniqueStudents = new Map<string, { student: Attendance, percentage: number }>();

        if (!selectedCourse) return Array.from(uniqueStudents.values());

        let desde = fDesde, hasta = fHasta;
        if (dateType === "HOY") desde = hasta = todayISO;
        if (dateType === "AYER") desde = hasta = yesterdayISO;

        attendance.forEach(a => {
            if (a.courseId === selectedCourse && a.date >= desde && a.date <= hasta) {
                if (!uniqueStudents.has(a.studentId)) {
                    const percentage = calculateAttendancePercentage(a.studentId);
                    uniqueStudents.set(a.studentId, {
                        student: a,
                        percentage
                    });
                }
            }
        });

        return Array.from(uniqueStudents.values());
    }, [attendance, selectedCourse, dateType, fDesde, fHasta]);
    const filteredStudents = useMemo(() => {
        return uniqueStudentsWithAttendance.filter(({ student }) => {
            const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
            return fullName.includes(searchTerm.toLowerCase());
        });
    }, [uniqueStudentsWithAttendance, searchTerm]);
    useEffect(() => {
        if (showProbTotalModal) {
            fetch(`/api/proxy/attendance?path=attendance/all`)
                .then(res => res.json())
                .then(data => {
                    setProbTotalAttendance(Array.isArray(data) ? data : []);
                })
                .catch(() => {
                    setProbTotalAttendance([]);
                });
            setProbTotalCourse("");
            setProbTotalFrom(todayISO);
            setProbTotalTo(todayISO);
            setProbTotalData([]);
            setProbTotalLoading(false);
            setProbTotalMsg("");
            setProbTotalFilter("");
        }
    }, [showProbTotalModal]);
    const handleTotalProbabilidad = () => {
        setProbTotalLoading(true);
        setProbTotalMsg("");
        if (!probTotalCourse || !probTotalFrom || !probTotalTo) {
            setProbTotalMsg("Selecciona curso y rango de fechas.");
            setProbTotalLoading(false);
            return;
        }
        const registrosCurso = probTotalAttendance.filter(
            (item) =>
                item.courseId === probTotalCourse &&
                item.date >= probTotalFrom &&
                item.date <= probTotalTo
        );
        const estudiantesMap: { [studentId: string]: any } = {};
        registrosCurso.forEach(item => {
            if (!estudiantesMap[item.studentId]) {
                estudiantesMap[item.studentId] = {
                    studentId: item.studentId,
                    firstName: item.firstName,
                    lastName: item.lastName,
                    email: item.email,
                    total: 0,
                    presentes: 0,
                };
            }
            estudiantesMap[item.studentId].total += 1;
            if (item.status === "PRESENT") {
                estudiantesMap[item.studentId].presentes += 1;
            }
        });
        const data = Object.values(estudiantesMap).map((est: any) => ({
            ...est,
            probabilidad: est.total > 0 ? Math.round((est.presentes / est.total) * 100) : 0,
        }));
        setProbTotalData(data);
        setProbTotalLoading(false);
        if (data.length === 0) setProbTotalMsg("No hay registros en ese rango.");
    };
    const filteredProbTotalData = probTotalData.filter(est =>
    (`${est.firstName} ${est.lastName}`.toLowerCase().includes(probTotalFilter.toLowerCase()) ||
        est.email?.toLowerCase().includes(probTotalFilter.toLowerCase()))
    );
    const getExportData = () => {
        const headers = ['ID', 'Nombre Completo', 'Fecha', 'Hora', 'Estado', 'Curso', 'Asistencia%'];
        const data = filteredStudents.map(({ student, percentage }) => {
            let fecha = student.date, hora = '';
            if (student.time) {
                hora = student.time;
            } else if (student.date.includes('T')) {
                [fecha, hora] = student.date.split('T');
                hora = hora?.slice(0, 8) || '';
            }
            return [
                student.attendanceId,
                `${student.firstName} ${student.lastName}`,
                fecha,
                hora,
                student.status,
                courseNameMap.get(student.courseId) || student.courseId,
                `${percentage}%`
            ];
        });
        return { headers, data };
    };

    const exportToCSV = () => {
        const { headers, data } = getExportData();
        const csvContent = [
            headers.join(','),
            ...data.map(row => row.join(','))
        ].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `reporte_asistencia.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setShowExportMenu(false);
    };

    const exportToExcel = () => {
        const { headers, data } = getExportData();
        const wb = XLSX.utils.book_new();
        const ws = XLSX.utils.aoa_to_sheet([headers, ...data]);
        XLSX.utils.book_append_sheet(wb, ws, "Asistencia");
        XLSX.writeFile(wb, `reporte_asistencia.xlsx`);
        setShowExportMenu(false);
    };

    return (
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 mt-2">
            <div className="bg-white rounded-xl shadow p-5 w-full">
                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1">
                        {/* 1. CURSO */}
                        <div className="flex flex-col md:flex-row items-center gap-2 mb-4">
                            <span className="font-semibold min-w-[70px]">Curso:</span>
                            <div className="w-full md:w-[290px]">
                                <RenderFloatingSelect
                                    options={courseOptions}
                                    value={selectedCourse}
                                    onChange={(e) => setSelectedCourse(e.target.value)}
                                >
                                    {""}
                                </RenderFloatingSelect>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-2 mb-4">
                            <span className="font-semibold min-w-[70px]">Fecha:</span>
                            <div className="flex flex-row gap-4 items-center">
                                <label className="flex items-center gap-1">
                                    <input
                                        type="radio"
                                        checked={dateType === "HOY"}
                                        onChange={() => setDateType("HOY")}
                                    /> <span>Hoy</span>
                                </label>
                                <label className="flex items-center gap-1">
                                    <input
                                        type="radio"
                                        checked={dateType === "AYER"}
                                        onChange={() => setDateType("AYER")}
                                    /> <span>Ayer</span>
                                </label>
                                <label className="flex items-center gap-1">
                                    <input
                                        type="radio"
                                        checked={dateType === "RANGO"}
                                        onChange={() => setDateType("RANGO")}
                                    /> <span>Rango</span>
                                </label>
                                {dateType === "RANGO" && (
                                    <div className="flex flex-row items-center gap-2 ml-2">
                                        <FloatingInput
                                            type="date"
                                            name="fDesde"
                                            id="fDesde"
                                            value={fDesde}
                                            max={fHasta}
                                            onChange={e => setFDesde(e.target.value)}
                                        >Desde</FloatingInput>
                                        <FloatingInput
                                            type="date"
                                            name="fHasta"
                                            id="fHasta"
                                            value={fHasta}
                                            min={fDesde}
                                            onChange={e => setFHasta(e.target.value)}
                                        >Hasta</FloatingInput>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-2 mb-4">
                            <span className="font-semibold min-w-[150px]">Buscar estudiante:</span>
                            <div className="flex-1 flex items-center gap-2">
                                <FloatingInput
                                    type="text"
                                    name="search"
                                    id="search"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    placeholder=" Nombre..."
                                >
                                    Buscar estudiante
                                </FloatingInput>
                            </div>
                            <div className="flex flex-col items-end min-w-[120px] relative ml-2">
                                <RenderButton
                                    text="Exportar"
                                    bg="bg-cincWhite"
                                    bgi="bg-greenSpark"
                                    icon={<FileExport className='text-cincWhite' />}
                                    onClick={() => setShowExportMenu(!showExportMenu)}
                                    disabled={!selectedCourse || filteredStudents.length === 0}
                                />
                                {showExportMenu && (
                                    <div className="absolute right-0 mt-10 w-44 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                                        <div className="py-1">
                                            <button
                                                onClick={exportToCSV}
                                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            >
                                                Exportar como CSV
                                            </button>
                                            <button
                                                onClick={exportToExcel}
                                                className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                                            >
                                                Exportar como Excel
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full mt-6">
                {!selectedCourse ? (
                    <div className="text-center text-gray-500 text-lg py-10">
                        Selecciona un curso para ver los registros de asistencia.
                    </div>
                ) : loading ? (
                    <p>Cargando...</p>
                ) : error ? (
                    <p className="text-red-500">{error}</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-4 py-2">Name</th>
                                    <th className="px-4 py-2">Course</th>
                                    <th className="px-4 py-2">Date</th>
                                    <th className="px-4 py-2">Status</th>
                                    <th className="px-4 py-2">Attendance%</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map(({ student, percentage }) => {
                                    let fecha = student.date, hora = '';
                                    if (student.time) {
                                        hora = student.time;
                                    } else if (student.date.includes('T')) {
                                        [fecha, hora] = student.date.split('T');
                                        hora = hora?.slice(0, 8) || '';
                                    }
                                    return (
                                        <tr key={student.attendanceId}>
                                            <td className="px-4 py-2">{student.firstName} {student.lastName}</td>
                                            <td className="px-4 py-2">{courseNameMap.get(student.courseId) || student.courseId}</td>
                                            <td className="px-4 py-2">{fecha}</td>
                                            <td className="px-4 py-2">{student.status}</td>
                                            <td className="px-4 py-2 text-center font-bold">
                                                <span className={
                                                    percentage >= 80 ? "text-green-600" :
                                                        percentage >= 50 ? "text-yellow-600" : "text-red-600"
                                                }>
                                                    {percentage}%
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
            <Modal show={showProbTotalModal} onClose={() => setShowProbTotalModal(false)}>
                <div>
                    <div className="mb-4">
                        <label className="font-semibold block mb-1">Curso:</label>
                        <RenderFloatingSelect
                            options={courseOptions}
                            value={probTotalCourse}
                            onChange={e => setProbTotalCourse(e.target.value)}
                            children={""}
                        />
                    </div>
                    <div className="mb-4 flex flex-col sm:flex-row gap-3">
                        <div>
                            <label className="block font-semibold mb-1">Desde:</label>
                            <input
                                type="date"
                                value={probTotalFrom}
                                onChange={e => setProbTotalFrom(e.target.value)}
                                className="border rounded px-2 py-1"
                                max={probTotalTo}
                            />
                        </div>
                        <div>
                            <label className="block font-semibold mb-1">Hasta:</label>
                            <input
                                type="date"
                                value={probTotalTo}
                                onChange={e => setProbTotalTo(e.target.value)}
                                className="border rounded px-2 py-1"
                                min={probTotalFrom}
                            />
                        </div>
                        <div className="flex items-end pb-1">
                            <button
                                onClick={handleTotalProbabilidad}
                                disabled={probTotalLoading}
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Probabilidad
                            </button>
                        </div>
                    </div>

                    <div className="mb-2">
                        <FloatingInput
                            type="text"
                            name="probTotalFilter"
                            id="probTotalFilter"
                            value={probTotalFilter}
                            onChange={e => setProbTotalFilter(e.target.value)}
                            placeholder="Buscar estudiante por nombre, apellido o email"
                        >
                            {""}
                        </FloatingInput>
                    </div>

                    <div className="mt-2">
                        {probTotalMsg && (
                            <div className="text-red-600 text-center mb-2">{probTotalMsg}</div>
                        )}
                        {filteredProbTotalData.length > 0 && (
                            <table className="w-full border-collapse rounded-xl overflow-hidden shadow text-sm">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="p-2 text-left">Nombre</th>
                                        <th className="p-2 text-left">Email</th>
                                        <th className="p-2 text-center">Asistencia (%)</th>
                                        <th className="p-2 text-center">Registros</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredProbTotalData.map((est, idx) => (
                                        <tr key={est.studentId} className={idx % 2 ? "bg-gray-50" : ""}>
                                            <td className="p-2">{est.firstName} {est.lastName}</td>
                                            <td className="p-2">{est.email}</td>
                                            <td className="p-2 text-center font-bold text-emerald-600">{est.probabilidad}%</td>
                                            <td className="p-2 text-center">{est.total}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </Modal>
        </div>
    );
}