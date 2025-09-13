import { useState, useEffect, useMemo, useCallback } from "react";
import Table from "@/components/page-content/ui/ui-react/Table";
import { useListAttendance } from "@/hooks/ListHookAttandance";
import { patchAttendanceStatus } from "@/services/attendanceApi";
import ListHookCourse from "@/hooks/ListHookCourse";

interface TableAttandaceProps {
  date?: string;
  courseId: string;
  searchTerm: string;
  dateMode?: "hoy" | "ayer" | "rango";
  range?: { from: string; to: string };
  onDataLoaded?: (data: any[]) => void;
}

export default function TableAttandace({
  date,
  courseId,
  searchTerm,
  dateMode,
  range,
  onDataLoaded
}: TableAttandaceProps) {
  const [search, setSearch] = useState(searchTerm);

  const { attendance, loading, error } = useListAttendance({
    date,
    courseId,
    searchTerm: search,
  });

  const { courses } = ListHookCourse();
  const [statusEdit, setStatusEdit] = useState<{ [id: string]: string }>({});
  const [loadingRow, setLoadingRow] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    open: boolean,
    item?: any,
    newStatus?: string
  }>({ open: false });

  const getCourseNameById = useCallback((id: string) => {
    const curso = courses.find((c) => c.courseId === id);
    return curso ? curso.nameCourse : "";
  }, [courses]);

  const attendanceSorted = useMemo(() => {
    let filtered = attendance;

    if (range && range.from && range.to) {
      filtered = attendance.filter(item =>
        item.date >= range.from && item.date <= range.to
      );
    } else if (date) {
      filtered = attendance.filter(item => item.date === date);
    }

    return [...filtered].sort((a, b) => {
      if (a.date < b.date) return -1;
      if (a.date > b.date) return 1;
      if (a.time && b.time) {
        if (a.time < b.time) return -1;
        if (a.time > b.time) return 1;
      }
      return 0;
    });
  }, [attendance, date, range]);

  const stats = useMemo(() => {
    const present = attendanceSorted.filter(a =>
      (statusEdit[a.attendanceId] || a.status) === "PRESENT"
    ).length;
    const absent = attendanceSorted.filter(a =>
      (statusEdit[a.attendanceId] || a.status) === "ABSENT"
    ).length;
    const late = attendanceSorted.filter(a =>
      (statusEdit[a.attendanceId] || a.status) === "LATE"
    ).length;

    return {
      total: attendanceSorted.length,
      present,
      absent,
      late
    };
  }, [attendanceSorted, statusEdit]);

  useEffect(() => {
    if (onDataLoaded) {
      onDataLoaded(attendanceSorted);
    }
  }, [attendanceSorted, onDataLoaded]);

  const handleRadioChange = useCallback((item: any, newStatus: string) => {
    setConfirmModal({
      open: true,
      item,
      newStatus,
    });
  }, []);

  const handleConfirm = useCallback(async () => {
    if (!confirmModal.item || !confirmModal.newStatus) return;
    setLoadingRow(confirmModal.item.attendanceId);

    try {
      await patchAttendanceStatus({
        attendanceId: confirmModal.item.attendanceId,
        studentId: confirmModal.item.studentId,
        courseId: confirmModal.item.courseId,
        date: confirmModal.item.date,
        status: confirmModal.newStatus,
      });

      setStatusEdit(prev => ({
        ...prev,
        [confirmModal.item.attendanceId]: confirmModal.newStatus
      }));

      setConfirmModal({ open: false });
    } catch (err: any) {
      alert(err.message || "Error actualizando asistencia");
    } finally {
      setLoadingRow(null);
    }
  }, [confirmModal]);

  const handleCancel = useCallback(() => {
    setConfirmModal({ open: false });
  }, []);

  const getStatusLabel = useCallback((status: string) => {
    switch (status) {
      case "PRESENT": return "Presente";
      case "ABSENT": return "Inasistencia";
      case "LATE": return "Atraso";
      default: return status;
    }
  }, []);

  const Modal = useCallback(({ open, onCancel, onConfirm, statusLabel, loading }: any) => {
    if (!open) return null;
    return (
      <div className="fixed inset-0 z-40 flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black bg-opacity-40 backdrop-blur-sm"
          onClick={onCancel}
        />
        <div className="relative z-50 bg-white border-2 border-blue-600 rounded-2xl shadow-2xl w-[94vw] max-w-md px-10 py-7 animate-fade-in flex flex-col items-center">
          <div className="text-xl font-bold mb-2 text-center text-blue-700">Cambiar asistencia</div>
          <div className="mb-7 text-center text-gray-700 text-base">
            ¿Seguro que quieres asignar{" "}
            <span className="font-bold text-blue-600">{statusLabel}</span>
            {" "}a este estudiante?
          </div>
          <div className="flex justify-end gap-4 mt-2 w-full">
            <button
              className="px-6 py-2 rounded-lg bg-gray-100 text-gray-700 font-semibold hover:bg-gray-200 transition border border-gray-200"
              onClick={onCancel}
              disabled={loading}
            >Cancelar</button>
            <button
              className="px-8 py-2 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition shadow"
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Aceptar"}
            </button>
          </div>
        </div>
      </div>
    );
  }, []);

  return (
    <>

      <div className="bg-white rounded-lg shadow-md p-4 mb-4">
        <h3 className="font-semibold text-lg mb-3">Resumen de Asistencia</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-600">Total Registrados</p>
            <p className="text-2xl font-bold text-blue-800">{stats.total}</p>
          </div>
          <div className="bg-green-50 p-3 rounded-lg border border-green-100">
            <p className="text-sm text-green-600">Presentes</p>
            <p className="text-2xl font-bold text-green-800">{stats.present}</p>
          </div>
          <div className="bg-red-50 p-3 rounded-lg border border-red-100">
            <p className="text-sm text-red-600">Inasistencias</p>
            <p className="text-2xl font-bold text-red-800">{stats.absent}</p>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-100">
            <p className="text-sm text-yellow-600">Atrasos</p>
            <p className="text-2xl font-bold text-yellow-800">{stats.late}</p>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Buscar estudiante..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <Table loading={loading}>
        <tr slot="headers">
          <th rowSpan={2} className="px-6 py-3">Imagen</th>
          <th rowSpan={2} className="px-6 py-3">Nombre Completo</th>
          <th rowSpan={2} className="px-6 py-3">Materia</th>
          <th rowSpan={2} className="px-6 py-3">Fecha</th>
          <th colSpan={3} className="px-6 py-3 text-center">Asistencia</th>
        </tr>
        <tr slot="headers">
          <th className="px-6 py-3 text-center">Inasistencia</th>
          <th className="px-6 py-3 text-center">Presente</th>
          <th className="px-6 py-3 text-center">Atraso</th>
        </tr>
        {error ? (
          <tr slot="rows">
            <td colSpan={8} className="p-4 text-center text-red-600 font-medium">
              {error}
            </td>
          </tr>
        ) : (
          attendanceSorted.map((item) => (
            <tr key={item.attendanceId} slot="rows" className="group">
              <td className="p-4 text-center">
                <img
                  src={item.s3ImageKey}
                  alt="Foto"
                  className="w-10 h-10 rounded-full object-cover border border-gray-300 mx-auto"
                />
              </td>
              <td className="p-4 whitespace-pre-line">
                {[item.firstName, item.lastName].filter(Boolean).join(' ')}
              </td>
              <td className="p-4">{getCourseNameById(item.courseId)}</td>
              <td className="p-4 text-center">{item.date}</td>
              <td className="p-4 text-center">
                <input
                  type="radio"
                  name={`attendance-${item.attendanceId}`}
                  className="accent-red-500"
                  checked={
                    (statusEdit[item.attendanceId] || item.status) === "ABSENT"
                  }
                  onChange={() => handleRadioChange(item, "ABSENT")}
                  disabled={loadingRow === item.attendanceId}
                />
              </td>
              <td className="p-4 text-center">
                <input
                  type="radio"
                  name={`attendance-${item.attendanceId}`}
                  className="accent-green-500"
                  checked={
                    (statusEdit[item.attendanceId] || item.status) === "PRESENT"
                  }
                  onChange={() => handleRadioChange(item, "PRESENT")}
                  disabled={loadingRow === item.attendanceId}
                />
              </td>
              <td className="p-4 text-center">
                <input
                  type="radio"
                  name={`attendance-${item.attendanceId}`}
                  className="accent-yellow-500"
                  checked={
                    (statusEdit[item.attendanceId] || item.status) === "LATE"
                  }
                  onChange={() => handleRadioChange(item, "LATE")}
                  disabled={loadingRow === item.attendanceId}
                />
              </td>
            </tr>
          ))
        )}
      </Table>

      <Modal
        open={confirmModal.open}
        onCancel={handleCancel}
        onConfirm={handleConfirm}
        statusLabel={getStatusLabel(confirmModal.newStatus || "")}
        loading={loadingRow === confirmModal.item?.attendanceId}
      />
    </>
  );
}
