import { useEffect, useState } from 'react';
import { fetchAllCourses } from '@/services/CourseServices';
import type { TCourse } from '@/type/CourseInterface';

export default function useCourses(reloadKey?: number) {
  const [courses, setCourses] = useState<TCourse[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadCourses = async () => {
    setLoading(true);
    try {
      const data = await fetchAllCourses();
      setCourses(data);
      setError(null);
    } catch (err) {
      console.error('Error loading courses:', err);
      setError('Error al cargar los cursos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, [reloadKey]);

  return {
    courses,
    loading,
    error,
    reload: loadCourses,
  };
}
