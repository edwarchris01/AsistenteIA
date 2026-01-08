import { STORAGE_KEY, STORAGE_VERSION, INITIAL_ASSISTANTS } from './constants';
import { Assistant } from '@/types/assistant';

interface StorageData {
  version: number;
  assistants: Assistant[];
}

export const storage = {
  /**
   * Get assistants from localStorage with safe parsing
   */
  getAssistants(): Assistant[] {
    if (typeof window === 'undefined') {
      return [];
    }

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      
      if (!data) {
        // Initialize with default data
        this.setAssistants(INITIAL_ASSISTANTS);
        return INITIAL_ASSISTANTS;
      }

      const parsed: StorageData = JSON.parse(data);

      // Version check
      if (parsed.version !== STORAGE_VERSION) {
        console.warn('Storage version mismatch, reinitializing...');
        this.setAssistants(INITIAL_ASSISTANTS);
        return INITIAL_ASSISTANTS;
      }

      return parsed.assistants || [];
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      // Return initial data on error
      return INITIAL_ASSISTANTS;
    }
  },

  /**
   * Save assistants to localStorage
   */
  setAssistants(assistants: Assistant[]): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      const data: StorageData = {
        version: STORAGE_VERSION,
        assistants,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      throw new Error('No se pudo guardar los datos');
    }
  },

  /**
   * Get a single assistant by ID
   */
  getAssistant(id: string): Assistant | undefined {
    const assistants = this.getAssistants();
    return assistants.find((a) => a.id === id);
  },

  /**
   * Add a new assistant
   */
  addAssistant(assistant: Assistant): void {
    const assistants = this.getAssistants();
    assistants.push(assistant);
    this.setAssistants(assistants);
  },

  /**
   * Update an existing assistant
   */
  updateAssistant(id: string, updates: Partial<Assistant>): void {
    const assistants = this.getAssistants();
    const index = assistants.findIndex((a) => a.id === id);
    
    if (index === -1) {
      throw new Error('Asistente no encontrado');
    }

    assistants[index] = { ...assistants[index], ...updates };
    this.setAssistants(assistants);
  },

  /**
   * Delete an assistant
   */
  deleteAssistant(id: string): void {
    const assistants = this.getAssistants();
    const filtered = assistants.filter((a) => a.id !== id);
    this.setAssistants(filtered);
  },

  /**
   * Clear all data
   */
  clear(): void {
    if (typeof window === 'undefined') {
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
  },
};
