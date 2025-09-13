import type { IApiResponse, IAuthServices } from "@/type/interfaces";
import type { User } from "@/type/User-interface";
import { AppError, HandleApiError } from "./ErrorServices";
import { config } from "@/config";

export class AuthServices implements IAuthServices {
    private readonly baseUrl: string;

    constructor() {
        this.baseUrl = "/api/proxy/auth";
    }

    async loginUser(payload: User): Promise<IApiResponse<any>> {
        try {
            const response = await fetch(`${this.baseUrl}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "api-key": import.meta.env.API_KEY || ""
                },
                body: JSON.stringify(payload),
            });


            if (!response.ok) {
                const error = await response.json();
                throw new AppError(
                    error.message ?? "Error al Iniciar Sesión",
                    "AUTH_ERROR",
                    response.status
                );
            }

            const data = await response.json();
            localStorage.setItem(config.auth.tokenKey, data.token);

            return { data };
        } catch (error) {
            return { error: HandleApiError(error) };
        }
    }

    async logOut(): Promise<void> {
        localStorage.removeItem(config.auth.tokenKey);
    }

    async getCurrentUser(): Promise<IApiResponse<any>> {
        try {
            const token = localStorage.getItem(config.auth.tokenKey);
            if (!token) {
                throw new AppError("Usuario no Autenticado", "AUTH_ERROR", 401);
            }

            const response = await fetch(`${this.baseUrl}/user/lista`, {
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new AppError(
                    "Fallo en obtener el usuario actual",
                    "AUTH_ERROR",
                    response.status
                );
            }

            const data = await response.json();
            return { data };
        } catch (error) {
            return { error: HandleApiError(error) };
        }
    }
}

export const authServices = new AuthServices();
