import { useEffect } from "react";

export function useLoadTeacherData(setEmail: (email: string) => void) {
  useEffect(() => {
    const raw = localStorage.getItem("teacherData");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.email) {
          setEmail(parsed.email);
        }
      } catch (err) {
        console.error("Error parseando teacherData:", err);
      }
    }
  }, []); 
}
