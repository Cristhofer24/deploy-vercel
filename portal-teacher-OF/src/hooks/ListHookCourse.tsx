import { getAllCourses } from "@/services/CoursesServices";
import type { Course } from "@/type/InterfaceCourse";
import { useEffect, useState } from "react";


export default function ListHookCourse() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        const fetchCourses = async () => {
          try {
            const data = await getAllCourses();
            setCourses(data);
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setLoading(false);
          }
        };
    
        fetchCourses();
      }, []);
      return { courses, loading, error };
}