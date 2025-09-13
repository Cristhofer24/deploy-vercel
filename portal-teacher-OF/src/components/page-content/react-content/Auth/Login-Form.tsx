import { useState } from "react"
import FullScreenLoader from '@components/page-content/ui/ui-react/FullScreenLoader'
import PasswordResetModal from '@components/page-content/react-content/Auth/PasswordResetModal'
import Form from './widgets/Form'
import Header from './widgets/Header'



export default function LoginForm() {
  const [showReset, setShowReset] = useState(false)
  const [redirecting, setRedirecting] = useState(false)

  return (
    <>
      <article className="w-full max-w-md">
        <section className="bg-pixelBlack/40 backdrop-blur-2xl border-2 rounded-3xl p-8 shadow-2xl relative animate-border-glow">
          <div className="absolute inset-0 bg-gradient-to-r from-pixelBlack/10 via-quantumGrey/5 to-pixelBlack/15 rounded-3xl blur-xl -z-10"></div>

          <header className="relative mb-8">
            <Header />
          </header>

          <main className="relative">
            <Form
              showReset={showReset}
              setShowReset={setShowReset}
              redirecting={redirecting}
              setRedirecting={setRedirecting}
            />
          </main>
        </section>
      </article>

      {redirecting && <FullScreenLoader />}
      {showReset && (
        <PasswordResetModal open={showReset} onClose={() => setShowReset(false)} />
      )}
    </>
  )
}
