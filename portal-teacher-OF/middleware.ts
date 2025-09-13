import type { MiddlewareHandler } from "astro";

export const onRequest = async ({ url, request, redirect }: Parameters<MiddlewareHandler>[0]): Promise<Response | void> => {
    const pathname = new URL(url).pathname;

    // 🔒 Definimos rutas protegidas
    const protectedRoutes = ["/Dashboard", "/AtendancePage", "/ReportPage"];

    // Verificar si el usuario tiene cookie de autenticación
    const cookies = request.headers.get("cookie") || "";
    const hasToken = cookies.includes("auth_token=");

    // Si intenta entrar a ruta protegida sin token → redirige a login
    if (protectedRoutes.includes(pathname) && !hasToken) {
        return redirect("/Login");
    }
    
    // Continue to next middleware/handler for non-protected routes
    return;
};
