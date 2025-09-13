import { useState } from 'react'

import Form from './widgets/Form'
import PasswordResetModal from './PasswordResetModal'
import FullScreenLoader from '../../ui/FullScreenLoader'


export default function LoginForm() {
  const [showReset, setShowReset] = useState(false)
  const [redirecting, setRedirecting] = useState(false)

  return (
    <>
      <article className='w-full max-w-md'>
        <section className='bg-pixelBlack/40 backdrop-blur-2xl border-2 rounded-3xl p-8 shadow-2xl relative animate-border-glow'>
          <div className='absolute inset-0 bg-gradient-to-r from-pixelBlack/10 via-quantumGrey/5 to-pixelBlack/15 rounded-3xl blur-xl -z-10'>
          </div>
          <header className='relative mb-8'>
            <div className='flex flex-col items-center justify-center mb-6'>
              <div className='bg-white p-4 rounded-full shadow-2xl border-4 border-white mb-4 animate-pulse-glow'>
                <img src="/images/logo/optifaceLogo.png" alt="logo" className='w-12 h-12 object-contain' />
              </div>
              <h1 className='text-2xl font-bold text-center text-white mb-2 animate-fade-in'>Optiface</h1>
              <p className='text-sm text-white/80 text-center animate-slide-in-up'>Bienvenido a Optiface</p>
            </div>
          </header>
          <main className='relative'>
            <Form 
              showReset={showReset}
              setShowReset={setShowReset}
              redirecting={redirecting}
              setRedirecting={setRedirecting}
            />
          </main>
        </section>
      </article>

      {/* Modales a pantalla completa */}
      {redirecting && <FullScreenLoader />}
      {showReset && <PasswordResetModal open={showReset} onClose={() => setShowReset(false)} />}
    </>
  )
}
