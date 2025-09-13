export default function CompleteRegister() {
  return (
    <div className="min-h-full flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-10 h-10 text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">¡Registro Completado!</h2>
        <p className="text-gray-600 mb-8">
          El usuario ha sido registrado exitosamente en el sistema.
        </p>
        <button
          onClick={() => window.close()}
          className="bg-greenSpark text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors w-full max-w-xs mx-auto"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
