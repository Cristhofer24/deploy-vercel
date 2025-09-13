import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Form from '../widgets/Form'
import { authServices } from '@/services/AuthServices'
import { generarPDF } from '@/utils/reporter'   

jest.mock('@/services/AuthServices', () => ({
    authServices: {
        loginUser: jest.fn(),
    },
}))

beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
})

describe('Informe de Autenticación', () => {
    const setup = () => {
        const setShowReset = jest.fn()
        const setRedirecting = jest.fn()
        render(
            <Form
                showReset={false}
                setShowReset={setShowReset}
                redirecting={false}
                setRedirecting={setRedirecting}
            />
        )
        return { setShowReset, setRedirecting }
    }

    const printReport = (
        title: string,
        start: number,
        success: boolean,
        errorMsg?: string
    ) => {
        const elapsed = Date.now() - start

        generarPDF(
            {
                titulo: title,
                tiempo: elapsed,
                resultado: success ? 'Autenticación exitosa' : 'Fallida',
                mensaje: errorMsg || (success ? 'Login OK' : 'Usuario o contraseña incorrectos'),
                recomendacion: errorMsg
                    ? 'No exponer detalles específicos como "contraseña incorrecta", usar un mensaje genérico: "Credenciales inválidas"'
                    : 'Todo correcto',
            },
            `reporte-${title.replace(/\s+/g, '_')}-${Date.now()}.pdf`
        )


        if (errorMsg) {
            console.log(`    Mensaje de error: "${errorMsg}"`)
            console.log(
                `   🔎 Recomendación: No exponer detalles específicos como "contraseña incorrecta", usar un mensaje genérico: "Credenciales inválidas"`
            )
        }
        if (elapsed > 500) {
            console.log(
                `    Advertencia: Tiempo de respuesta alto, considera optimizar hashing o consultas de base de datos`
            )
        }
    }

    it('autenticación exitosa', async () => {
        (authServices.loginUser as jest.Mock).mockResolvedValue({
            data: {
                email: 'test@demo.com',
                role: 'TEACHER',
                token: 'abc123',
                fullName: 'Test User',
                organizationId: 'org1',
            },
            error: null,
        })

        const { setRedirecting } = setup()
        const start = Date.now()

        fireEvent.change(screen.getByPlaceholderText(/Ingrese su correo electrónico/i), {
            target: { value: 'luis.insuasti@onescreensolutions.com' },
        })
        fireEvent.change(screen.getByPlaceholderText(/••••••••••/i), {
            target: { value: 'Password12345' },
        })

        fireEvent.submit(screen.getByRole('button', { name: /iniciar sesión/i }))

        await waitFor(() => {
            expect(authServices.loginUser).toHaveBeenCalledWith({
                email: 'luis.insuasti@onescreensolutions.com',
                password: 'Password12345',
            })
            expect(localStorage.getItem('email')).toBe('test@demo.com')
            expect(setRedirecting).toHaveBeenCalledWith(true)
        })

        printReport('Test de login correcto', start, true)
    })

    it('credenciales incorrectas', async () => {
        (authServices.loginUser as jest.Mock).mockResolvedValue({
            data: null,
            error: 'Invalid credentials',
        })

        setup()
        const start = Date.now()

        fireEvent.change(screen.getByPlaceholderText(/Ingrese su correo electrónico/i), {
            target: { value: 'fail@demo.com' },
        })
        fireEvent.change(screen.getByPlaceholderText(/••••••••••/i), {
            target: { value: 'wrong' },
        })

        fireEvent.submit(screen.getByRole('button', { name: /iniciar sesión/i }))

        const errorMsg = await screen.findByText(/Usuario o contraseña incorrectos/i)

        printReport('Test de login fallido', start, false, errorMsg.textContent || undefined)
    })
})
