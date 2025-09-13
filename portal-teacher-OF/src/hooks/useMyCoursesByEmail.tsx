import { useEffect, useState } from "react";
import axios from "axios";
export interface Course {
    courseId: string;
    nameCourse: string;
    codeCourse: string;
    teacherId: string;
    active: boolean;
    schoolYear: string;
    createdAt: string;
    updatedAt: string | null;
}

export interface User {
    userId: string;
    email: string;
    role: string;
}
export const useMyCoursesByEmail = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const email = localStorage.getItem("email");
            const role = localStorage.getItem("role");

            if (!email || email === "undefined" || role !== "TEACHER") {
                setCourses([]);
                setLoading(false);
                return;
            }

            try {
                const { data: users } = await axios.get<User[]>("/api/proxy/users/all");
                const teacher = users.find(
                    (u) => u.email === email && u.role === "TEACHER"
                );

                if (!teacher) {
                    setCourses([]);
                    setLoading(false);
                    return;
                }

                const { data: allCourses } = await axios.get<Course[]>(
                    "/api/proxy/courses/all"
                );

                const myCourses = allCourses.filter((c) => c.teacherId === teacher.userId);
                setCourses(myCourses);
            } catch (error) {
                console.error("Error fetching courses:", error);
                setCourses([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { courses, loading };
};
