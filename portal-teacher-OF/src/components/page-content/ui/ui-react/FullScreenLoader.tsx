import LoadingIcon from '@/icons/react/LoadingIcon';

export default function FullScreenLoader() {
    return (
        <div className="fixed inset-0 z-50 bg-gradient-to-t from-vibrantBlue via-pixelBlack to-vibrantBlue flex flex-col items-center justify-center gap-8 min-h-screen animate-fade-in">
            <div className="flex flex-col items-center justify-center gap-8">
                <img
                    src="/images/logo/optifaceLogo.png"
                    alt="Optiface Logo"
                    className="w-32 h-32 object-contain animate-slide-down animate-pulse-glow"
                />
                <p className="text-3xl font-bold text-white text-center animate-slide-down">
                    Bienvenido a Optiface
                </p>

            </div>
        </div>
    );
}
