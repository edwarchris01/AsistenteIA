'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useAssistants } from '@/hooks/useAssistants';
import { ChatPanel } from '@/components/chat/ChatPanel';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';

export default function TrainingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  
  const { getAssistant, updateAssistant } = useAssistants();
  const [assistant, setAssistant] = useState(getAssistant(id));
  const [rules, setRules] = useState(assistant?.rules || '');
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  useEffect(() => {
    const currentAssistant = getAssistant(id);
    if (currentAssistant) {
      setAssistant(currentAssistant);
      setRules(currentAssistant.rules || '');
    }
  }, [id, getAssistant]);

  if (!assistant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Asistente no encontrado
          </h2>
          <p className="text-gray-600 mb-6">
            El asistente que buscas no existe o fue eliminado
          </p>
          <Button onClick={() => router.push('/')}>
            Volver al inicio
          </Button>
        </div>
      </div>
    );
  }

  const handleSaveRules = async () => {
    setIsSaving(true);
    try {
      await updateAssistant(id, { rules });
      setToast({ message: 'Entrenamiento guardado exitosamente', type: 'success' });
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : 'Error al guardar',
        type: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.push('/')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a la lista
        </button>

        {/* Assistant Info Card */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                {assistant.name}
              </h1>
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center text-sm">
                  <span className="font-medium text-gray-700 mr-2">Idioma:</span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                    {assistant.language}
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="font-medium text-gray-700 mr-2">Tono:</span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full">
                    {assistant.tone}
                  </span>
                </div>
                <div className="flex items-center text-sm">
                  <span className="font-medium text-gray-700 mr-2">Audio:</span>
                  <span
                    className={`px-3 py-1 rounded-full ${
                      assistant.audioEnabled
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {assistant.audioEnabled ? 'Habilitado' : 'Deshabilitado'}
                  </span>
                </div>
              </div>
              <div className="mt-3 text-sm text-gray-600">
                <span className="font-medium">Distribución de respuestas:</span>{' '}
                Cortas {assistant.responseLength.short}% · Medias{' '}
                {assistant.responseLength.medium}% · Largas{' '}
                {assistant.responseLength.long}%
              </div>
            </div>
          </div>
        </div>

        {/* Training and Chat Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Training Section */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Entrenamiento
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              Define las instrucciones y reglas que guiarán el comportamiento del asistente
            </p>
            <textarea
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              placeholder="Ej: Eres un asistente especializado en..."
              className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <div className="flex justify-end mt-4">
              <Button onClick={handleSaveRules} isLoading={isSaving}>
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                </svg>
                Guardar Entrenamiento
              </Button>
            </div>
          </div>

          {/* Chat Section */}
          <div className="lg:h-[600px]">
            <ChatPanel assistantName={assistant.name} assistantId={id} />
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
