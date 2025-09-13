import React from 'react';

interface ProcessingProgressProps {
  isProcessing: boolean;
  progress: {
    upload: number;
    embedding: number;
    save: number;
  };
  onCancel?: () => void;
}

export function ProcessingProgress({ isProcessing, progress, onCancel }: ProcessingProgressProps) {
  if (!isProcessing) return null;

  const totalProgress = Math.round((progress.upload + progress.embedding + progress.save) / 3);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
        <div className="text-center mb-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Procesando imagen...
          </h3>
          <p className="text-sm text-gray-600">
            Esto puede tomar unos segundos
          </p>
        </div>

        {/* Barra de progreso general */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progreso general</span>
            <span>{totalProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${totalProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Progreso detallado */}
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Subiendo a AWS S3</span>
            <span className="text-sm font-medium text-gray-900">{progress.upload}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progress.upload}%` }}
            ></div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Extrayendo embedding</span>
            <span className="text-sm font-medium text-gray-900">{progress.embedding}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-yellow-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progress.embedding}%` }}
            ></div>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Guardando datos</span>
            <span className="text-sm font-medium text-gray-900">{progress.save}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div 
              className="bg-purple-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: `${progress.save}%` }}
            ></div>
          </div>
        </div>

        {/* Botón de cancelar */}
        {onCancel && (
          <div className="text-center">
            <button
              onClick={onCancel}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
