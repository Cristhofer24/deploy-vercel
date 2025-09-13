import React, { useState } from 'react';
import type { User } from '@/type/User-interface';
import { authServices } from '@/services/AuthServices';
import LoadingIcon from '@/icons/react/LoadingIcon';
import UserIcon from '@/icons/react/userIcon';
import SecurityIcon from '@/icons/react/SecurityIcon';
import ShowIcon from '@/icons/react/ShowIcon';
import HideIcon from '@/icons/react/HideIcon';

interface FormProps {
    showReset: boolean;
    setShowReset: (value: boolean) => void;
    redirecting: boolean;
    setRedirecting: (value: boolean) => void;
}

export default function Form({ setShowReset, setRedirecting }: FormProps) {
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setErrorMessage(null);
        setLoading(true);

        localStorage.clear();

        const formData = new FormData(e.currentTarget);
        const user: User = {
            email: formData.get('email') as string,
            password: formData.get('password') as string,
        };

        try {
            const { data, error } = await authServices.loginUser(user);
            if (error) throw error;

            if (data.email) localStorage.setItem('email', data.email);
            if (data.role) localStorage.setItem('role', data.role);
            if (data.token) localStorage.setItem('token', data.token);
            if (data.fullName) localStorage.setItem('fullName', data.fullName);
            if (data.organizationId) localStorage.setItem('organizationId', data.organizationId);

            setRedirecting(true);
            setTimeout(() => {
                window.location.href = '/Dashboard';
            }, 2000);
        } catch {
            setErrorMessage('Usuario o contraseña incorrectos');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="w-full space-y-4 animate-form-container">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                {/* Email */}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <UserIcon className="w-5 h-5 text-gray-500" />
                    </div>
                    <input
                        type="email"
                        name="email"
                        placeholder="Ingrese su correo electrónico"
                        className="w-full pl-10 pr-4 py-3 bg-white text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500"
                        required
                    />
                </div>

                {/* Password */}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <SecurityIcon className="w-5 h-5 text-gray-500" />
                    </div>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="••••••••••"
                        className="w-full pl-10 pr-12 py-3 bg-white text-gray-800 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder-gray-500"
                        required
                    />
                    <button
                        type="button"
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 hover:text-gray-700 transition-colors"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? (
                            <HideIcon className="w-5 h-5 text-gray-500" />
                        ) : (
                            <ShowIcon className="w-5 h-5 text-gray-500" />
                        )}
                    </button>
                </div>

                {/* Botón Login */}
                <button
                    type="submit"
                    className="w-full bg-vibrantBlue text-white py-3 rounded-lg font-semibold uppercase tracking-wide hover:scale-105 hover:bg-vibrantBlue/80 transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
                    disabled={loading}
                >
                    {loading ? (
                        <div className="flex items-center justify-center gap-2">
                            <LoadingIcon className="animate-spin h-5 w-5 text-white" />
                            <span>Cargando...</span>
                        </div>
                    ) : (
                        'INICIAR SESIÓN'
                    )}
                </button>

                {/* Error */}
                {errorMessage && (
                    <div className="text-red-300 text-sm p-3 bg-red-500/20 border border-red-400/30 rounded-lg">
                        {errorMessage}
                    </div>
                )}

                {/* Olvidaste contraseña */}
                <div className="flex justify-start items-center text-sm">
                    <button
                        type="button"
                        onClick={() => setShowReset(true)}
                        className="text-white hover:scale-105 hover:text-white/80 transition-all cursor-pointer"
                    >
                        ¿Olvidaste tu contraseña?
                    </button>
                </div>
            </form>
        </section>
    );
}
