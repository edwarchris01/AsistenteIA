import { AssistantFormData, ResponseLength } from '@/types/assistant';

export interface ValidationError {
  field: string;
  message: string;
}

export const validators = {
  /**
   * Validate assistant name
   */
  validateName(name: string): string | null {
    if (!name || name.trim().length === 0) {
      return 'El nombre es requerido';
    }
    if (name.trim().length < 3) {
      return 'El nombre debe tener al menos 3 caracteres';
    }
    return null;
  },

  /**
   * Validate language selection
   */
  validateLanguage(language: string): string | null {
    if (!language || language.trim().length === 0) {
      return 'El idioma es requerido';
    }
    return null;
  },

  /**
   * Validate tone selection
   */
  validateTone(tone: string): string | null {
    if (!tone || tone.trim().length === 0) {
      return 'El tono es requerido';
    }
    return null;
  },

  /**
   * Validate response length percentages
   * Must sum to exactly 100
   */
  validateResponseLength(responseLength: ResponseLength): string | null {
    const { short, medium, long } = responseLength;

    // Check if all values are numbers
    if (
      typeof short !== 'number' ||
      typeof medium !== 'number' ||
      typeof long !== 'number'
    ) {
      return 'Todos los valores deben ser números';
    }

    // Check if all values are non-negative
    if (short < 0 || medium < 0 || long < 0) {
      return 'Los valores no pueden ser negativos';
    }

    // Check if sum equals 100
    const sum = short + medium + long;
    if (sum !== 100) {
      return `La suma debe ser 100% (actual: ${sum}%)`;
    }

    return null;
  },

  /**
   * Validate step 1 of the form
   */
  validateStep1(data: Partial<AssistantFormData>): ValidationError[] {
    const errors: ValidationError[] = [];

    const nameError = this.validateName(data.name || '');
    if (nameError) {
      errors.push({ field: 'name', message: nameError });
    }

    const languageError = this.validateLanguage(data.language || '');
    if (languageError) {
      errors.push({ field: 'language', message: languageError });
    }

    const toneError = this.validateTone(data.tone || '');
    if (toneError) {
      errors.push({ field: 'tone', message: toneError });
    }

    return errors;
  },

  /**
   * Validate step 2 of the form
   */
  validateStep2(data: Partial<AssistantFormData>): ValidationError[] {
    const errors: ValidationError[] = [];

    if (!data.responseLength) {
      errors.push({
        field: 'responseLength',
        message: 'La configuración de longitud es requerida',
      });
      return errors;
    }

    const lengthError = this.validateResponseLength(data.responseLength);
    if (lengthError) {
      errors.push({ field: 'responseLength', message: lengthError });
    }

    return errors;
  },

  /**
   * Validate complete form
   */
  validateForm(data: Partial<AssistantFormData>): ValidationError[] {
    const step1Errors = this.validateStep1(data);
    const step2Errors = this.validateStep2(data);
    return [...step1Errors, ...step2Errors];
  },
};
