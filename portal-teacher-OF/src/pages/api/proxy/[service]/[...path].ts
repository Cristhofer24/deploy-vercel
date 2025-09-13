import type { APIRoute } from "astro";

const services: Record<string, string | undefined> = {
    auth: import.meta.env.PUBLIC_API_AUTH,
    users: import.meta.env.PUBLIC_API_USERS,
    attendance: import.meta.env.PUBLIC_API_ATTENDANCE,
    courses: import.meta.env.PUBLIC_API_COURSES,
    sendmail: import.meta.env.PUBLIC_API_SENDMAIL,
    organizaciones: import.meta.env.PUBLIC_API_ORGANIZACIONES,
};

export const ALL: APIRoute = async ({ params, request }) => {
    const { service, path } = params;
    const baseUrl = services[service as string];

    if (!baseUrl) {
        return new Response(JSON.stringify({ error: "Servicio no válido" }), {
            status: 400,
        });
    }

    // Captura el resto de la ruta
    const subPath = Array.isArray(path) ? path.join("/") : path ?? "";
    const targetUrl = `${baseUrl}/${subPath}`;

    const res = await fetch(targetUrl, {
        method: request.method,
        headers: {
            "Content-Type": "application/json",
            "api-key": import.meta.env.API_KEY || "",
            Authorization: request.headers.get("Authorization") ?? "",
        },
        body: request.method !== "GET" ? await request.text() : undefined,
    });

    const data = await res.text();
    return new Response(data, {
        status: res.status,
        headers: { "Content-Type": "application/json" },
    });
};
