import { config } from "@/config";

type ApiResp<T = any> = { ok: boolean; data?: T; error?: string };

async function postJSON<T>(url: string, body: any): Promise<ApiResp<T>> {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "api-key": config.ApiKeys.APIKEY },
            body: JSON.stringify(body),
        });
        const text = await res.text();
        let data: any = undefined;
        try { data = text ? JSON.parse(text) : undefined; } catch { /* texto */ }
        if (!res.ok) return { ok: false, error: (data?.message ?? data ?? text ?? "Error") };
        return { ok: true, data };
    } catch (e: any) {
        return { ok: false, error: e?.message ?? "Network error" };
    }
}

const BASE = config.api.API_MAIL;

export const passwordResetService = {
    forgot(email: string) {
        return postJSON<{ email: string; role: string; message: string }>(
            `${BASE}/mail/password/forgot`,
            { email: email.trim().toLowerCase() }
        );
    },
    verify(email: string, otp: string) {
        return postJSON<{ valid: boolean; resetToken: string }>(
            `${BASE}/mail/password/verify`,
            { email: email.trim().toLowerCase(), otp }
        );
    },
    update(resetToken: string, newPassword: string) {
        return postJSON<{ message: string }>(
            `${BASE}/mail/password/update`,
            { resetToken, newPassword }
        );
    },
};
