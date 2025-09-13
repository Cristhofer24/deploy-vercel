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
        setMsg("Code was sent to the email");
        setStep(2);
    };

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault(); setErr(null); setMsg(null); setLoading(true);
        const r = await passwordResetService.verify(email, otp);
        setLoading(false);
        if (!r.ok || !r.data?.resetToken) return setErr(r.error || "OTP inválido o expirado");
        setResetToken(r.data.resetToken);
        setMsg("Code verified. Set your new password..");
        setStep(3);
    };
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault(); setErr(null); setMsg(null); setLoading(true);
        const r = await passwordResetService.update(resetToken, newPassword);
        setLoading(false);
        if (!r.ok) return setErr(r.error || "No se pudo actualizar la contraseña");
        setMsg("Password updated. You can now log in.");
        setTimeout(close, 1200);
    };
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold">
                        {step === 1 && "Recover password"}
                        {step === 2 && "Validate code"}
                        {step === 3 && "New password"}
                    </h3>
                    <button onClick={close} className="text-sm text-gray-500 hover:text-black">✕</button>
                </div>

                {step === 1 && (
                    <form onSubmit={handleForgot} className="space-y-3">
                        <input
                            type="email"
                            required
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        <button disabled={loading} className="w-full rounded-md bg-black text-white py-2 hover:opacity-90">
                            {loading ? "Saving..." : "Send code"}
                        </button>
                    </form>
                )}

                {step === 2 && (
                    <form onSubmit={handleVerify} className="space-y-3">
                        <input
                            type="text" inputMode="numeric" pattern="[0-9]*"
                            required placeholder="Code sent to your email"
                            value={otp} onChange={(e) => setOtp(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        <button disabled={loading} className="w-full rounded-md bg-black text-white py-2 hover:opacity-90">
                            {loading ? "Verifying..." : "Verify code"}
                        </button>
                        <button type="button" onClick={() => setStep(1)} className="w-full rounded-md border py-2">
                            Change email
                        </button>
                    </form>
                )}

                {step === 3 && (
                    <form onSubmit={handleUpdate} className="space-y-3">
                        <input
                            type="password" required minLength={6}
                            placeholder="New password"
                            value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                            className="w-full border rounded-md px-3 py-2"
                        />
                        <button disabled={loading} className="w-full rounded-md bg-black text-white py-2 hover:opacity-90">
                            {loading ? "Updating..." : "Update password"}
                        </button>
                    </form>
                )}

                {msg && <p className="mt-3 text-sm text-green-600">{msg}</p>}
                {err && <p className="mt-3 text-sm text-red-600">{err}</p>}
            </div>
        </div>
    );
}
