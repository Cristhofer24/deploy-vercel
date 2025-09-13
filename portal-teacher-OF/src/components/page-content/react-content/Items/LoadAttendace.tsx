import { useEffect, useState } from "react";
import FloatingInput from "@/components/page-content/ui/ui-react/FloatingInput";
import RenderFloatingSelect from "@/components/page-content/ui/ui-react/RederFloatingSelect";
import TableAttandace from "@/components/page-content/react-content/Table/TableAttandace";
import { apiAxios } from "@/services/apiAxios";
import ListHookCourse from "@/hooks/ListHookCourse";
import { getInstitutionId } from "@/utils/getInstitution";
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
                <button className="absolute right-4 top-4 text-lg font-bold" onClick={onClose}>×</button>
                {children}
            </div>
        </div>
    );
}

const withCacheBuster = (url: string) => {
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}v=${Date.now()}`;
};

export default function LoadAttendance() {
    const organizationId = getInstitutionId();
    const [selectedCourse, setSelectedCourse] = useState("");
    const [showTable, setShowTable] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [today, setToday] = useState('');
    const [yesterdayDate, setYesterdayDate] = useState('');

    useEffect(() => {
        const now = new Date();
        const t = now.toISOString().split("T")[0];
        const y = new Date(now.getTime() - 86400000).toISOString().split("T")[0];
        setToday(t);
        setYesterdayDate(y);
    }, []);

    const [dateMode, setDateMode] = useState<"hoy" | "ayer" | "rango">("hoy");
    const [currentDate, setCurrentDate] = useState(today);
    const [customRange, setCustomRange] = useState({ from: today, to: today });
    const [selectedDate, setSelectedDate] = useState(today);

    const { courses } = ListHookCourse();

    const [showAddModal, setShowAddModal] = useState(false);
    const [modalCourse, setModalCourse] = useState("");
    const [modalTeacher, setModalTeacher] = useState("");
    const [users, setUsers] = useState<any[]>([]);
    const [studentModalSearch, setStudentModalSearch] = useState("");
    const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
    const [selectedStudentId, setSelectedStudentId] = useState("");
    const [selectedStudentName, setSelectedStudentName] = useState("");
    const [addMsg, setAddMsg] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [imageMsg, setImageMsg] = useState("");
    const [zoomLevel, setZoomLevel] = useState(100);

    // ✅ corregido: ahora usamos /users/all
    useEffect(() => {
        if (showAddModal && users.length === 0 && organizationId) {
            apiAxios.get(`/api/proxy/users/users/all`)
                .then((res) => {
                    const filtered = (res.data as any[]).filter(user => user.organizationId === organizationId);
                    setUsers(filtered);
                })
                .catch((err) => {
                    console.error("Error al cargar usuarios:", err);
                });
        }
    }, [showAddModal, users.length, organizationId]);

    const courseOptions = [
        { value: "", label: "Seleccionar Curso", selected: false },
        ...courses.map((course) => ({
            value: course.courseId,
            label: course.nameCourse,
            selected: false,
        })),
    ];

    useEffect(() => {
        if (dateMode === "hoy") setCurrentDate(today);
        else if (dateMode === "ayer") setCurrentDate(yesterdayDate);
        setImageUrl("");
    }, [dateMode, today, yesterdayDate]);

    useEffect(() => {
        setShowTable(false);
        setImageUrl("");
    }, [selectedCourse, dateMode, currentDate, customRange.from, customRange.to, selectedDate]);

    useEffect(() => {
        if (!modalCourse) setModalTeacher("");
        else {
            const found = courses.find((c) => c.courseId === modalCourse);
            setModalTeacher(found?.teacherId || "");
        }
    }, [modalCourse, courses]);

    useEffect(() => {
        const students = users.filter((u) => u.role === "STUDENT");
        const filtered = students.filter((s) =>
            s.firstName?.toLowerCase().includes(studentModalSearch.toLowerCase()) ||
            s.lastName?.toLowerCase().includes(studentModalSearch.toLowerCase()) ||
            s.email?.toLowerCase().includes(studentModalSearch.toLowerCase())
        );
        setFilteredStudents(filtered);
    }, [studentModalSearch, users]);

    const handleSelectStudent = (id: string, name: string) => {
        setSelectedStudentId(id);
        setSelectedStudentName(name);
        setStudentModalSearch(name);
        setFilteredStudents([]);
        setAddMsg("");
    };

    const handleAgregar = async () => {
        setAddMsg("");
        if (!modalCourse) return setAddMsg("Selecciona un curso.");
        if (!selectedStudentId) return setAddMsg("Selecciona un estudiante.");
        if (!modalTeacher) return setAddMsg("No se encontró el profesor para el curso.");

        const targetDate = dateMode === "rango" ? selectedDate : currentDate;

        try {
            // ✅ corregido: ahora /attendance/all
            const attRes = await apiAxios.get(`/api/proxy/attendance/attendance/all`);
            const attendance: any[] = Array.isArray(attRes.data) ? attRes.data : [];

            const yaExiste = attendance.some(a =>
                a.courseId === modalCourse &&
                a.studentId === selectedStudentId &&
                a.date === targetDate
            );
            if (yaExiste) {
                setAddMsg("Este estudiante ya tiene asistencia registrada para esa fecha.");
                return;
            }

            // ✅ corregido: ahora /attendance/save
            await apiAxios.post(`/api/proxy/attendance/attendance/save`, {
                courseId: modalCourse,
                studentId: selectedStudentId,
                teacherId: modalTeacher,
                date: targetDate,
                time: new Date().toLocaleTimeString("en-GB", { hour12: false }),
                status: "PRESENT",
                detectedAutomatically: false,
                confidenceScore: 1.0,
                organizationId,
            });

            setAddMsg("Asistencia agregada correctamente.");
            setSelectedStudentId("");
            setSelectedStudentName("");
            setStudentModalSearch("");
            setFilteredStudents([]);
            setShowTable(true);
        } catch (error) {
            setAddMsg("Error al agregar asistencia.");
        }
    };

    const handleBuscar = () => {
        if (!selectedCourse) return alert("Selecciona una clase");
        if (dateMode === "rango" && !selectedDate) return alert("Selecciona la fecha.");
        setShowTable(true);
        setImageUrl("");
    };

    const handleVerImagen = async () => {
        try {
            setImageMsg("");
            setImageUrl("");

            const targetDate = dateMode === "rango" ? selectedDate : currentDate;

            // ✅ asistencia viene de attendance
            const attRes = await apiAxios.get(`/api/proxy/attendance/attendance/all`);
            const attendance: any[] = Array.isArray(attRes.data) ? attRes.data : [];

            const hayAsistencia = attendance.some(
                (a) => a.courseId === selectedCourse && a.date === targetDate
            );
            if (!hayAsistencia) {
                setImageMsg("No hay asistencia registrada para ese curso en la fecha seleccionada.");
                return;
            }

            // ✅ clases también desde attendance, no class
            const clsRes = await apiAxios.get(`/api/proxy/attendance/class/all`);
            const classes: any[] = Array.isArray(clsRes.data) ? clsRes.data : [];

            const sameDay = classes.filter(
                (c) => c.courseId === selectedCourse && c.sessionDate === targetDate
            );

            if (!sameDay.length) {
                setImageMsg("No se encontró la clase para ese curso y fecha.");
                return;
            }

            const latestClass = sameDay.reduce((a, b) => {
                const getTs = (c: any) => {
                    const iso =
                        c?.createdAt ??
                        (c?.sessionDate ? `${c.sessionDate}T${c.startTime ?? "00:00:00"}` : "");
                    return Date.parse(iso) || 0;
                };
                return getTs(b) > getTs(a) ? b : a;
            }, sameDay[0]);

            const key = latestClass?.photoKey as string;
            if (!key) {
                setImageMsg("La clase no tiene photoKey disponible.");
                return;
            }

            const base = key.startsWith("http")
                ? key
                : `https://image-student.s3.amazonaws.com/${key}`;
            setImageUrl(withCacheBuster(base));
        } catch (e) {
            console.error(e);
            setImageMsg("Error al obtener la imagen.");
        }
    };

    const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 20, 200));
    const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 20, 50));
    const handleZoomReset = () => setZoomLevel(100);
    const courseName = courses.find(c => c.courseId === modalCourse)?.nameCourse;
    const [zoomPreview, setZoomPreview] = useState<string>("");
    const [zoomBgPos, setZoomBgPos] = useState({ x: 0, y: 0 });
    return (
        <div className="w-full max-w-6xl mx-auto px-2 sm:px-4 mt-2">
            <div className="bg-white rounded-xl shadow p-5 w-full">
                <div className="flex flex-col lg:flex-row gap-6">
                    <div className="flex-1">
                        {/* Curso */}
                        <div className="mb-2 w-full max-w-lg">
                            <RenderFloatingSelect
                                options={courseOptions}
                                value={selectedCourse}
                                onChange={(e) => setSelectedCourse(e.target.value)}
                                children={""}
                            />
                        </div>
                        <div className="mb-2 flex flex-wrap items-center gap-4">
                            <label className="block font-semibold text-gray-700">Fecha:</label>
                            <label className="inline-flex items-center mr-4">
                                <input
                                    type="radio"
                                    checked={dateMode === "hoy"}
                                    onChange={() => setDateMode("hoy")}
                                    className="mr-1"
                                />
                                Hoy
                            </label>
                            <label className="inline-flex items-center mr-4">
                                <input
                                    type="radio"
                                    checked={dateMode === "ayer"}
                                    onChange={() => setDateMode("ayer")}
                                    className="mr-1"
                                />
                                Ayer
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    checked={dateMode === "rango"}
                                    onChange={() => setDateMode("rango")}
                                    className="mr-1"
                                />
                                Fecha específica
                            </label>
                            {dateMode === "rango" && (
                                <div className="flex gap-2 ml-2 flex-wrap">
                                    <input
                                        type="date"
                                        value={selectedDate}
                                        onChange={e => setSelectedDate(e.target.value)}
                                        className="border rounded px-2 py-1"
                                        max={today}
                                    />
                                </div>
                            )}
                        </div>
                        <div className="mb-3 flex flex-col sm:flex-row gap-3 items-start sm:items-end w-full">
                            <div className="flex-1 min-w-[220px]">
                                <button
                                    onClick={() => {
                                        setShowAddModal(true);
                                        setModalCourse(selectedCourse);
                                        setModalTeacher("");
                                        setSelectedStudentId("");
                                        setSelectedStudentName("");
                                        setStudentModalSearch("");
                                        setAddMsg("");
                                    }}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded mr-3 disabled:opacity-50"
                                    disabled={!selectedCourse}
                                >
                                    Agregar estudiante
                                </button>
                            </div>
                            <div>
                                <button
                                    onClick={handleBuscar}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded mr-3"
                                >
                                    Buscar
                                </button>
                                {showTable && (
                                    <button
                                        onClick={handleVerImagen}
                                        className="border border-gray-400 text-gray-700 hover:bg-gray-100 font-semibold py-2 px-4 rounded"
                                    >
                                        Ver imagen
                                    </button>
                                )}

                            </div>
                        </div>
                        <div className="mt-2 flex gap-3">
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                        {imageMsg && !imageUrl && (
                            <div className="bg-gray-100 p-4 rounded-lg text-center">
                                <p className="text-red-600">{imageMsg}</p>
                            </div>
                        )}
                        {imageUrl && (
                            <div className="border rounded-lg p-4 bg-gray-50">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-semibold">Imagen de la clase</h3>
                                </div>
                                <div
                                    className="relative mx-auto cursor-crosshair overflow-auto"
                                    style={{ maxHeight: "400px" }}
                                    onClick={(e) => {
                                        const rect = e.currentTarget.getBoundingClientRect();
                                        const x = (e.clientX - rect.left) / rect.width;
                                        const y = (e.clientY - rect.top) / rect.height;
                                        setZoomBgPos({ x, y });
                                        setZoomPreview(imageUrl);
                                    }}
                                >
                                    <img
                                        key={imageUrl}
                                        src={imageUrl}
                                        alt="Imagen de clase"
                                        className="mx-auto border rounded object-contain"
                                        style={{
                                            width: "100%",
                                            maxHeight: "400px",
                                        }}
                                        onError={() => {
                                            setImageMsg("No se pudo cargar la imagen.");
                                            setImageUrl("");
                                        }}
                                    />
                                </div>
                                {zoomPreview && (
                                    <div className="mt-4 text-center">
                                        <h4 className="text-sm mb-2 font-semibold text-gray-700">Vista con lupa (clic)</h4>
                                        <div
                                            className="mx-auto border rounded-lg"
                                            style={{
                                                width: 300,
                                                height: 300,
                                                backgroundImage: `url(${zoomPreview})`,
                                                backgroundSize: '200%',
                                                backgroundPosition: `${zoomBgPos.x * 100}% ${zoomBgPos.y * 100}%`,
                                                backgroundRepeat: 'no-repeat',
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            </div>
            <div className="w-full mt-6">
                {showTable && today && (
                    <TableAttandace
                        courseId={selectedCourse}
                        searchTerm={searchTerm}
                        dateMode={dateMode}
                        date={dateMode === "rango" ? selectedDate : currentDate}
                    />
                )}
            </div>
            <Modal show={showAddModal} onClose={() => setShowAddModal(false)}>
                <div className="mb-4">
                    <label className="font-semibold block mb-1">Curso:</label>
                    <RenderFloatingSelect
                        options={courseOptions}
                        value={modalCourse}
                        onChange={(e) => setModalCourse(e.target.value)}
                        children={""}
                    />
                </div>
                <div className="mb-4 relative">
                    <label className="font-semibold block mb-1">Buscar por estudiante:</label>
                    <FloatingInput
                        type="text"
                        name="studentModalSearch"
                        id="studentModalSearch"
                        value={studentModalSearch}
                        onChange={(e) => {
                            setStudentModalSearch(e.target.value);
                            setSelectedStudentId("");
                            setSelectedStudentName("");
                            setAddMsg("");
                        }}
                        placeholder="Name, surname or email"
                    >
                        {""}
                    </FloatingInput>
                    {studentModalSearch && filteredStudents.length > 0 && (
                        <ul className="absolute z-10 bg-white w-full border rounded mt-1 max-h-40 overflow-y-auto shadow">
                            {filteredStudents.map((student) => (
                                <li
                                    key={student.userId}
                                    className="p-2 hover:bg-blue-100 cursor-pointer"
                                    onClick={() =>
                                        handleSelectStudent(
                                            student.userId,
                                            `${student.firstName} ${student.lastName}`
                                        )
                                    }
                                >
                                    {student.firstName} {student.lastName} ({student.email})
                                </li>
                            ))}
                        </ul>
                    )}
                    {selectedStudentId && (
                        <div className="mt-2 text-gray-600">
                            Selected student: <b>{selectedStudentName}</b>
                        </div>
                    )}
                </div>
                <div className="mb-4">
                    <p className="text-sm text-gray-600">
                        La asistencia se registrará para: <br />
                        <b>{modalCourse ? courses.find(c => c.courseId === modalCourse)?.nameCourse : "Ningún curso"}</b> el dia <b>{dateMode === "rango" ? selectedDate : currentDate}</b>
                    </p>
                </div>
                <div className="flex gap-4 items-center">
                    <button
                        onClick={handleAgregar}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
                    >
                        Agregar
                    </button>

                    <span className="text-sm">{addMsg}</span>
                </div>
            </Modal>

        </div>
    );
}
