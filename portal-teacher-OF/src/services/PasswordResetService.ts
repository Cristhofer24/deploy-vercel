type ApiResp<T = any> = {
    ok: boolean;
    data?: T;
    error?: string;
    status?: number;
};

async function postJSON<T>(url: string, body: any): Promise<ApiResp<T>> {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "api-key": import.meta.env.API_KEY || "", // 🔑 clave de seguridad
            },
            body: JSON.stringify(body),
        });

        const text = await res.text();
        let data: any = undefined;
        try {
            data = text ? JSON.parse(text) : undefined;
        } catch {
            // si la respuesta no es JSON (texto plano), se mantiene como string
        }

        if (!res.ok) {
            return {
                ok: false,
                error: data?.message ?? text ?? "Error en la petición",
                status: res.status,
            };
        }

        return { ok: true, data, status: res.status };
    } catch (e: any) {
        return { ok: false, error: e?.message ?? "Network error" };
    }
}

export const passwordResetService = {
    forgot(email: string) {
        return postJSON<{ email: string; role: string; message: string }>(
            `/api/proxy/sendmail?path=mail/password/forgot`,
            { email: email.trim().toLowerCase() }
        );
    },

    verify(email: string, otp: string) {
        return postJSON<{ valid: boolean; resetToken: string }>(
            `/api/proxy/sendmail?path=mail/password/verify`,
            { email: email.trim().toLowerCase(), otp }
        );
    },

    update(resetToken: string, newPassword: string) {
        return postJSON<{ message: string }>(
            `/api/proxy/sendmail?path=mail/password/update`,
            { resetToken, newPassword }
        );
    },
};
