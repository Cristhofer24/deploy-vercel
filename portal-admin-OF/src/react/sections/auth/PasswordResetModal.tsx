import { useState } from "react";
import { passwordResetService } from "@/services/PasswordResetService";



type Props = { open: boolean; onClose: () => void };

export default function PasswordResetModal({ open, onClose }: Props) {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [resetToken, setResetToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState<string | null>(null);
    const [err, setErr] = useState<string | null>(null);

    if (!open) return null;

    const resetAll = () => {
        setStep(1); setEmail(""); setOtp(""); setResetToken("");
        setNewPassword(""); setMsg(null); setErr(null);
    };

    const close = () => { resetAll(); onClose(); };
    const handleForgot = async (e: React.FormEvent) => {
        e.preventDefault(); setErr(null); setMsg(null); setLoading(true);
        const r = await passwordResetService.forgot(email);
        setLoading(false);
        if (!r.ok) return setErr(r.error || "Error enviando OTP");
        setMsg("Código OTP enviado a tu correo electrónico");
        setStep(2);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault(); setErr(null); setMsg(null); setLoading(true);
        const r = await passwordResetService.verify(email, otp);
        setLoading(false);
        if (!r.ok || !r.data?.resetToken) return setErr(r.error || "OTP inválido o expirado");
        setResetToken(r.data.resetToken);
        setMsg("Código verificado. Establece tu nueva contraseña.");
        setStep(3);
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault(); setErr(null); setMsg(null); setLoading(true);
        const r = await passwordResetService.update(resetToken, newPassword);
        setLoading(false);
        if (!r.ok) return setErr(r.error || "No se pudo actualizar la contraseña");
        setMsg("Contraseña actualizada. Ya puedes iniciar sesión.");
        setTimeout(close, 1200);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-2xl bg-pixelBlack/90 backdrop-blur-xl border border-white/20 p-8 shadow-2xl animate-slide-down">
                {/* Close Button */}
                <button 
                    onClick={close} 
                    className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-vibrantBlue rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-white text-center mb-4">
                    {step === 1 && "Recuperar Contraseña"}
                    {step === 2 && "Validar Código"}
                    {step === 3 && "Nueva Contraseña"}
                </h2>

                {/* Instructions */}
                <p className="text-white/80 text-center mb-8 text-sm leading-relaxed">
                    {step === 1 && "Ingresa tu correo electrónico y te enviaremos un código OTP para restablecer tu contraseña."}
                    {step === 2 && "Ingresa el código de verificación que enviamos a tu correo electrónico."}
                    {step === 3 && "Crea una nueva contraseña segura para tu cuenta."}
                </p>

                {/* Step 1: Email Input */}
                {step === 1 && (
                    <form onSubmit={handleForgot} className="space-y-6">
                        <div className="relative">
                            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <input
                                type="email"
                                required
                                placeholder="Ingrese su correo electrónico"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full pl-10 pr-4 py-3 bg-white/10 text-white placeholder-gray-400 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-vibrantBlue focus:border-vibrantBlue"
                            />
                        </div>
                        
                        <div className="flex gap-3">
                            <button 
                                type="button" 
                                onClick={close}
                                className="flex-1 flex items-center justify-center gap-2 bg-transparent border border-white/30 text-white py-3 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Volver
                            </button>
                            <button 
                                type="submit"
                                disabled={loading} 
                                className="flex-1 bg-vibrantBlue text-white py-3 rounded-lg font-semibold hover:bg-vibrantBlue/80 transition-colors disabled:opacity-50"
                            >
                                {loading ? "Enviando..." : "Enviar Código"}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 2: OTP Verification */}
                {step === 2 && (
                    <form onSubmit={handleVerify} className="space-y-6">
                        <div className="relative">
                            <input
                                type="text" 
                                inputMode="numeric" 
                                pattern="[0-9]*"
                                required 
                                placeholder="Código de verificación"
                                value={otp} 
                                onChange={(e) => setOtp(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 text-white placeholder-gray-400 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-vibrantBlue focus:border-vibrantBlue text-center text-lg tracking-widest"
                            />
                        </div>
                        
                        <div className="flex gap-3">
                            <button 
                                type="button" 
                                onClick={() => setStep(1)}
                                className="flex-1 flex items-center justify-center gap-2 bg-transparent border border-white/30 text-white py-3 rounded-lg hover:bg-white/10 transition-colors"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Cambiar Email
                            </button>
                            <button 
                                type="submit"
                                disabled={loading} 
                                className="flex-1 bg-vibrantBlue text-white py-3 rounded-lg font-semibold hover:bg-vibrantBlue/80 transition-colors disabled:opacity-50"
                            >
                                {loading ? "Verificando..." : "Verificar Código"}
                            </button>
                        </div>
                    </form>
                )}

                {/* Step 3: New Password */}
                {step === 3 && (
                    <form onSubmit={handleUpdate} className="space-y-6">
                        <div className="relative">
                            <input
                                type="password" 
                                required 
                                minLength={6}
                                placeholder="Nueva contraseña"
                                value={newPassword} 
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-3 bg-white/10 text-white placeholder-gray-400 rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-vibrantBlue focus:border-vibrantBlue"
                            />
                        </div>
                        
                        <button 
                            type="submit"
                            disabled={loading} 
                            className="w-full bg-vibrantBlue text-white py-3 rounded-lg font-semibold hover:bg-vibrantBlue/80 transition-colors disabled:opacity-50"
                        >
                            {loading ? "Actualizando..." : "Actualizar Contraseña"}
                        </button>
                    </form>
                )}

                {/* Messages */}
                {msg && (
                    <div className="mt-4 p-3 bg-green-500/20 border border-green-400/30 rounded-lg">
                        <p className="text-sm text-green-300 text-center">{msg}</p>
                    </div>
                )}
                {err && (
                    <div className="mt-4 p-3 bg-red-500/20 border border-red-400/30 rounded-lg">
                        <p className="text-sm text-red-300 text-center">{err}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
