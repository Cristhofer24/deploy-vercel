import type { APIRoute } from "astro";

const services: Record<string, string | undefined> = {
    users: import.meta.env.PUBLIC_API_USERS,
    attendance: import.meta.env.PUBLIC_API_ATTENDANCE,
    courses: import.meta.env.PUBLIC_API_COURSES,
    sendmail: import.meta.env.PUBLIC_API_SENDMAIL,
    organizaciones: import.meta.env.PUBLIC_API_ORGANIZACIONES,
};

export const ALL: APIRoute = async ({ params, request }) => {
    const service = params.service as string;
    const baseUrl = services[service];
    if (!baseUrl) {
        return new Response(JSON.stringify({ error: "Servicio no válido" }), {
            status: 400,
        });
    }

    const url = new URL(request.url);
    const path = url.searchParams.get("path") || "";
    const targetUrl = `${baseUrl}/${path}`;


    const res = await fetch(targetUrl, {
        method: request.method,
        headers: {
            "Content-Type": "application/json",
            "api-key": import.meta.env.API_KEY || "", 
        },
        body: request.method !== "GET" ? await request.text() : undefined,
    });


    const data = await res.text();
    return new Response(data, {
        status: res.status,
        headers: { "Content-Type": "application/json" },
    });
};
