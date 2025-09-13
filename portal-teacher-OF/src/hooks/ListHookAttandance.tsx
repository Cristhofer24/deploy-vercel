import { useEffect, useState, useCallback, useRef } from "react";
import type { Attendance } from "@/type/AttandanceIterface";
import { getAllAttendance } from "@/services/AttandanceServices";

interface AttendanceFilters {
  date?: string;
  courseId?: string;
  searchTerm?: string;
}

export const useListAttendance = ({
  date = "",
  courseId = "",
  searchTerm = ""
}: AttendanceFilters = {}) => {
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [filteredAttendance, setFilteredAttendance] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isFirstLoad = useRef(true);
  const fetchAttendance = useCallback(async () => {
    if (isFirstLoad.current) setLoading(true);
    try {
      const data = await getAllAttendance();
      setAttendance(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err: any) {
      setError(err?.message || "Error al cargar asistencia");
    } finally {
      if (isFirstLoad.current) {
        setLoading(false);
        isFirstLoad.current = false;
      }
    }
  }, []);

  useEffect(() => {
    let filtered = attendance;

    if (date) {
      filtered = filtered.filter(att =>
        att.date && att.date === date
      );
    }
    if (courseId) {
      filtered = filtered.filter(att =>
        att.courseId === courseId
      );
    }
    if (searchTerm && searchTerm.trim()) {
      const search = searchTerm.trim().toLowerCase();
      filtered = filtered.filter(
        att =>
          (att.firstName?.toLowerCase().includes(search) ?? false) ||
          (att.lastName?.toLowerCase().includes(search) ?? false) ||
          (att.studentId?.toLowerCase().includes(search) ?? false)
      );
    }

    setFilteredAttendance(filtered);
  }, [attendance, date, courseId, searchTerm]);
  useEffect(() => {
    fetchAttendance();
    const interval = setInterval(fetchAttendance, 1000);
    return () => clearInterval(interval);
  }, [fetchAttendance]);

  return { attendance: filteredAttendance, loading, error };
};
