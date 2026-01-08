'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAssistants } from '@/hooks/useAssistants';
import { AssistantCard } from '@/components/assistant/AssistantCard';
import { AssistantFormModal } from '@/components/assistant/AssistantFormModal';
import { Button } from '@/components/ui/Button';
import { Toast } from '@/components/ui/Toast';
import { Assistant, AssistantFormData } from '@/types/assistant';

export default function HomePage() {
  const router = useRouter();
  const { assistants, loading, createAssistant, updateAssistant, deleteAssistant } = useAssistants();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | undefined>();
  const [modalMode, setModalMode] = useState<'create' | 'edit'>('create');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleCreateClick = () => {
    setSelectedAssistant(undefined);
    setModalMode('create');
    setIsModalOpen(true);
  };

  const handleEditClick = (assistant: Assistant) => {
    setSelectedAssistant(assistant);
    setModalMode('edit');
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;

    try {
      await deleteAssistant(deleteConfirm);
      setToast({ message: 'Asistente eliminado exitosamente', type: 'success' });
      setDeleteConfirm(null);
    } catch (error) {
      setToast({
        message: error instanceof Error ? error.message : 'Error al eliminar',
        type: 'error',
      });
    }
  };

  const handleTrainClick = (id: string) => {
    router.push(`/${id}`);
  };

  const handleSave = async (data: AssistantFormData) => {
    try {
      if (modalMode === 'create') {
        await createAssistant(data);
        setToast({ message: 'Asistente creado exitosamente', type: 'success' });
      } else if (selectedAssistant) {
        await updateAssistant(selectedAssistant.id, data);
        setToast({ message: 'Asistente actualizado exitosamente', type: 'success' });
      }
    } catch (error) {
      throw error;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
          <p className="mt-4 text-gray-600">Cargando asistentes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Asistentes IA</h1>
            <p className="text-gray-600 mt-1">
              Gestiona y entrena tus asistentes inteligentes
            </p>
          </div>
          <Button onClick={handleCreateClick}>
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M12 4v16m8-8H4" />
            </svg>
            Crear Asistente
          </Button>
        </div>

        {/* Assistants List or Empty State */}
        {assistants.length === 0 ? (
          <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
            <svg
              className="w-16 h-16 mx-auto text-gray-400 mb-4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              No hay asistentes creados
            </h2>
            <p className="text-gray-600 mb-6">
              Comienza creando tu primer asistente inteligente
            </p>
            <Button onClick={handleCreateClick}>
              Crear mi primer asistente
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {assistants.map((assistant) => (
              <AssistantCard
                key={assistant.id}
                assistant={assistant}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
                onTrain={handleTrainClick}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      <AssistantFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        assistant={selectedAssistant}
        mode={modalMode}
      />

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ¿Eliminar asistente?
            </h3>
            <p className="text-gray-600 mb-6">
              Esta acción no se puede deshacer. ¿Estás seguro de que deseas eliminar este
              asistente?
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Eliminar
              </Button>
            </div>
          </div>
        </div>
      )}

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
