import { useState, useEffect, useCallback } from 'react';
import { Assistant, AssistantFormData } from '@/types/assistant';
import { storage } from '@/lib/storage';

interface UseAssistantsReturn {
  assistants: Assistant[];
  loading: boolean;
  error: string | null;
  createAssistant: (data: AssistantFormData) => Promise<Assistant>;
  updateAssistant: (id: string, data: Partial<Assistant>) => Promise<void>;
  deleteAssistant: (id: string) => Promise<void>;
  getAssistant: (id: string) => Assistant | undefined;
  refreshAssistants: () => void;
}

export function useAssistants(): UseAssistantsReturn {
  const [assistants, setAssistants] = useState<Assistant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAssistants = useCallback(() => {
    try {
      setLoading(true);
      setError(null);
      const data = storage.getAssistants();
      setAssistants(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar asistentes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAssistants();
  }, [loadAssistants]);

  const createAssistant = useCallback(
    async (data: AssistantFormData): Promise<Assistant> => {
      return new Promise((resolve, reject) => {
        try {
          const newAssistant: Assistant = {
            id: Date.now().toString(),
            ...data,
            rules: '',
          };

          storage.addAssistant(newAssistant);
          setAssistants((prev) => [...prev, newAssistant]);
          resolve(newAssistant);
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Error al crear asistente';
          setError(message);
          reject(new Error(message));
        }
      });
    },
    []
  );

  const updateAssistant = useCallback(
    async (id: string, data: Partial<Assistant>): Promise<void> => {
      return new Promise((resolve, reject) => {
        try {
          storage.updateAssistant(id, data);
          setAssistants((prev) =>
            prev.map((assistant) =>
              assistant.id === id ? { ...assistant, ...data } : assistant
            )
          );
          resolve();
        } catch (err) {
          const message = err instanceof Error ? err.message : 'Error al actualizar asistente';
          setError(message);
          reject(new Error(message));
        }
      });
    },
    []
  );

  const deleteAssistant = useCallback(async (id: string): Promise<void> => {
    return new Promise((resolve, reject) => {
      try {
        storage.deleteAssistant(id);
        setAssistants((prev) => prev.filter((assistant) => assistant.id !== id));
        resolve();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Error al eliminar asistente';
        setError(message);
        reject(new Error(message));
      }
    });
  }, []);

  const getAssistant = useCallback(
    (id: string): Assistant | undefined => {
      return assistants.find((a) => a.id === id);
    },
    [assistants]
  );

  const refreshAssistants = useCallback(() => {
    loadAssistants();
  }, [loadAssistants]);

  return {
    assistants,
    loading,
    error,
    createAssistant,
    updateAssistant,
    deleteAssistant,
    getAssistant,
    refreshAssistants,
  };
}
