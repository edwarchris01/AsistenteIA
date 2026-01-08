'use client';

import React, { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { LANGUAGES, TONES, RESPONSE_LENGTH_OPTIONS } from '@/lib/constants';
import { validators } from '@/lib/validators';
import { Assistant, AssistantFormData } from '@/types/assistant';

interface AssistantFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: AssistantFormData) => Promise<void>;
  assistant?: Assistant;
  mode: 'create' | 'edit';
}

export function AssistantFormModal({
  isOpen,
  onClose,
  onSave,
  assistant,
  mode,
}: AssistantFormModalProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<AssistantFormData>>({
    name: '',
    language: '',
    tone: '',
    responseLength: { short: 33, medium: 33, long: 34 },
    audioEnabled: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (assistant && mode === 'edit') {
        setFormData({
          name: assistant.name,
          language: assistant.language,
          tone: assistant.tone,
          responseLength: assistant.responseLength,
          audioEnabled: assistant.audioEnabled,
        });
      } else {
        setFormData({
          name: '',
          language: '',
          tone: '',
          responseLength: { short: 33, medium: 33, long: 34 },
          audioEnabled: false,
        });
      }
      setCurrentStep(1);
      setErrors({});
    }
  }, [isOpen, assistant, mode]);

  const validateStep1 = (): boolean => {
    const validationErrors = validators.validateStep1(formData);
    const errorMap: Record<string, string> = {};
    validationErrors.forEach((err) => {
      errorMap[err.field] = err.message;
    });
    setErrors(errorMap);
    return validationErrors.length === 0;
  };

  const validateStep2 = (): boolean => {
    const validationErrors = validators.validateStep2(formData);
    const errorMap: Record<string, string> = {};
    validationErrors.forEach((err) => {
      errorMap[err.field] = err.message;
    });
    setErrors(errorMap);
    return validationErrors.length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    setCurrentStep(1);
    setErrors({});
  };

  const handleSave = async () => {
    if (!validateStep2()) {
      return;
    }

    setIsLoading(true);
    try {
      await onSave(formData as AssistantFormData);
      onClose();
    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : 'Error al guardar',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateResponseLength = (key: 'short' | 'medium' | 'long', value: number) => {
    setFormData((prev) => ({
      ...prev,
      responseLength: {
        ...prev.responseLength!,
        [key]: value,
      },
    }));
  };

  const sum =
    (formData.responseLength?.short || 0) +
    (formData.responseLength?.medium || 0) +
    (formData.responseLength?.long || 0);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="3xl"
      title={mode === 'create' ? 'Crear Asistente' : 'Editar Asistente'}
    >
      <div className="space-y-6">
        {/* Stepper */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center">
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold transition-all ${
                currentStep === 1
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-green-600 bg-green-600 text-white'
              }`}
            >
              {currentStep === 1 ? '1' : '✓'}
            </div>
            <div
              className={`w-24 h-0.5 mx-2 transition-all ${
                currentStep === 2 ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            />
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold transition-all ${
                currentStep === 2
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 bg-white text-gray-400'
              }`}
            >
              2
            </div>
          </div>
        </div>

        {errors.general && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-800 text-sm">
            {errors.general}
          </div>
        )}

        {/* Step 1: Datos básicos */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Paso 1: Datos Básicos
            </h3>
            <Input
              label="Nombre del Asistente"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              error={errors.name}
              placeholder="Ej: Asistente de Ventas"
              required
            />
            <Select
              label="Idioma"
              value={formData.language}
              onChange={(e) => setFormData({ ...formData, language: e.target.value })}
              options={LANGUAGES}
              error={errors.language}
              placeholder="Selecciona un idioma"
              required
            />
            <Select
              label="Tono / Personalidad"
              value={formData.tone}
              onChange={(e) => setFormData({ ...formData, tone: e.target.value })}
              options={TONES}
              error={errors.tone}
              placeholder="Selecciona un tono"
              required
            />
          </div>
        )}

        {/* Step 2: Configuración de respuestas */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Paso 2: Configuración de Respuestas
            </h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Longitud de Respuestas (debe sumar 100%)
              </label>
              <div className="grid grid-cols-3 gap-4">
                {RESPONSE_LENGTH_OPTIONS.map((option) => (
                  <div key={option.key}>
                    <Input
                      label={option.label}
                      type="number"
                      min="0"
                      max="100"
                      value={formData.responseLength?.[option.key] || 0}
                      onChange={(e) =>
                        updateResponseLength(option.key, parseInt(e.target.value) || 0)
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Suma actual: <span className={sum === 100 ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'}>{sum}%</span>
                </p>
                {sum !== 100 && (
                  <p className="text-sm text-red-600">
                    Ajusta los valores para que sumen 100%
                  </p>
                )}
              </div>
              {errors.responseLength && (
                <p className="mt-1 text-sm text-red-600">{errors.responseLength}</p>
              )}
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="audioEnabled"
                checked={formData.audioEnabled}
                onChange={(e) =>
                  setFormData({ ...formData, audioEnabled: e.target.checked })
                }
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="audioEnabled" className="ml-2 text-sm text-gray-700">
                Habilitar respuestas de audio
              </label>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex justify-between pt-4 border-t border-gray-200">
          {currentStep === 1 ? (
            <div />
          ) : (
            <Button variant="secondary" onClick={handleBack}>
              Atrás
            </Button>
          )}
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>
              Cancelar
            </Button>
            {currentStep === 1 ? (
              <Button onClick={handleNext}>Siguiente</Button>
            ) : (
              <Button onClick={handleSave} isLoading={isLoading}>
                Guardar
              </Button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
