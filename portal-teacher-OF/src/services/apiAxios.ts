import axios from "axios";

// Axios centralizado para llamadas al proxy en Astro
// Todas las requests deben ir a rutas tipo:
//   /api/proxy/{servicio}/{rutaDelMicroservicio}
//
// Ejemplo:
//   apiAxios.get("/api/proxy/users/users/all")
//   apiAxios.post("/api/proxy/attendance/attendance/save", body)

export const apiAxios = axios.create({
    baseURL: "/",
});

apiAxios.interceptors.request.use((request) => {
    if (!request.headers) {
        request.headers = {};
    }

    // Siempre JSON salvo que se sobrescriba manualmente
    if (!request.headers["Content-Type"]) {
        request.headers["Content-Type"] = "application/json";
    }

    // Agregar api-key desde variables de entorno (inyectadas por Astro)
    request.headers["api-key"] = import.meta.env.API_KEY || "";

    // Token guardado en localStorage (si existe)
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (token) {
        request.headers["Authorization"] = `Bearer ${token}`;
    }

    return request;
});
