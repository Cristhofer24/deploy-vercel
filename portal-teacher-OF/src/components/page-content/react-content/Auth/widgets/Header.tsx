import React from 'react';

export default function Header() {
    return (
        <header className='flex flex-col items-center gap-4 animate-slide-down'>
            <div className='w-16 h-16 bg-white rounded-full border-2 border-pixelBlack/50 shadow-lg overflow-hidden animate-header-logo'>
                <img
                    src="/images/logo/optifaceLogo.png"
                    alt="logo-optiface"
                    className='w-full h-full object-cover'
                />
            </div>
            <div className='text-center animate-header-text'>
                <h1 className='text-2xl font-bold text-white mb-1'>OPTIFACE</h1>
                <p className='text-sm text-white/80'>Portal del Profesor</p>
            </div>
        </header>
    );
}
