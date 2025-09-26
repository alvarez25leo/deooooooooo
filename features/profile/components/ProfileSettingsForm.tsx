"use client";

import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Switch } from "@heroui/switch";
import { CheckboxGroup } from "@heroui/checkbox";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { motion } from "framer-motion";
import { useUser } from "@/contexts/UserContext";
import { useNotification } from "@/components/notifications/NotificationProvider";
import { UserSubscriptionService, UserSubscription, UpdateUserSubscriptionFieldsRequest } from "../services/userSubscriptionService";

interface ProfileSettings {
  name: string;
  reminderFrequency: string;
  subscriptionActive: boolean;
  subscriptionType: "free" | "vip";
  communicationStyle: string;
  responseType: string;
  explanationType: string;
  audioResponse: boolean;
  selectedVoice: string;
}

const initialSettings: ProfileSettings = {
  name: "",
  reminderFrequency: "",
  subscriptionActive: false,
  subscriptionType: "free",
  communicationStyle: "",
  responseType: "",
  explanationType: "",
  audioResponse: false,
  selectedVoice: "female-1",
};

const reminderFrequencies = [
  { key: "daily", label: "Diario" },
  { key: "weekly", label: "Semanal" },
  { key: "biweekly", label: "Quincenal" },
  { key: "interdiary", label: "Interdiario" },
  { key: "weekend", label: "Fin de semana" },
  { key: "custom", label: "Personalizado" },
];

const communicationStyles = [
  { key: "formal_professional", label: "Formal y Profesional" },
  { key: "friendly_approachable", label: "Amigable y Accesible" },
  { key: "inspirational_motivational", label: "Inspiracional y Motivacional" },
  { key: "direct_straightforward", label: "Directo y Claro" },
];

const responseTypes = [
  { key: "short", label: "Breve" },
  { key: "long", label: "Detallado" },
];

const explanationTypes = [
  { key: "direct", label: "Directo" },
  { key: "story_based", label: "Basado en Historias" },
];

const voiceOptions = [
  { key: "female-1", label: "Voz Femenina 1" },
  { key: "female-2", label: "Voz Femenina 2" },
  { key: "male-1", label: "Voz Masculina 1" },
  { key: "male-2", label: "Voz Masculina 2" },
];

export default function ProfileSettingsForm() {
  const { user, updateUser } = useUser();
  const { showNotification } = useNotification();
  const [settings, setSettings] = useState<ProfileSettings>(initialSettings);
  const [originalSettings, setOriginalSettings] = useState<ProfileSettings>(initialSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Función para detectar si hay cambios
  const hasChanges = () => {
    return JSON.stringify(settings) !== JSON.stringify(originalSettings);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Prepare the data for the API call
      const updateData: UpdateUserSubscriptionFieldsRequest = {
        frequency: settings.reminderFrequency,
        is_active: settings.subscriptionActive,
        communication_style: settings.communicationStyle,
        explanation_type: settings.explanationType,
        response_detail: settings.responseType as 'short' | 'long',
        name: settings.name,
      };

      // Call the API to update user subscription fields
      await UserSubscriptionService.updateUserSubscriptionFields(updateData);

      // Update the user context with the new name if it changed
      if (user && settings.name !== user.name) {
        updateUser({ name: settings.name });
      }

      // Update original settings to reflect saved state
      setOriginalSettings(settings);

      // Show success notification
      showNotification({
        type: 'success',
        title: '¡Perfil actualizado!',
        message: 'Tus configuraciones se han guardado correctamente.',
        duration: 4000,
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      
      // Show error notification
      showNotification({
        type: 'error',
        title: 'Error al guardar',
        message: 'No se pudieron guardar los cambios. Por favor, inténtalo de nuevo.',
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = <K extends keyof ProfileSettings>(
    key: K,
    value: ProfileSettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  // Load user subscription data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setIsLoadingData(true);
        
        // Set user name from context
        if (user?.name) {
          setSettings(prev => ({ ...prev, name: user.name }));
        }

        // Fetch subscription data
        const subscriptions = await UserSubscriptionService.getUserSubscriptions();
        
        if (subscriptions.length > 0) {
          const subscription = subscriptions[0]; // Take the first subscription
          
          const loadedSettings = {
            ...initialSettings,
            name: user?.name || "",
            reminderFrequency: subscription.frequency || "",
            subscriptionActive: subscription.is_active,
            communicationStyle: subscription.communication_style || "",
            responseType: subscription.response_detail || "",
            explanationType: subscription.explanation_type || "",
          };
          
          setSettings(loadedSettings);
          setOriginalSettings(loadedSettings);
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      } finally {
        setIsLoadingData(false);
      }
    };

    loadUserData();
  }, [user]);

  if (isLoadingData) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4"></div>
            <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Información Personal
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Configura tu información básica
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="space-y-4">
                <Input
                  label="Nombre completo"
                  placeholder="Ingresa tu nombre completo"
                  value={settings.name}
                  onChange={(e) => updateSetting("name", e.target.value)}
                  classNames={{
                    inputWrapper: "bg-white/80 dark:bg-gray-700/80 border-0 h-12",
                    label: "text-gray-700 dark:text-gray-300",
                    input: "text-gray-900 dark:text-white",
                  }}
                  radius="lg"
                />
              </div>
            </CardBody>
          </Card>
        </motion.div>

      {/* Subscription Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Suscripción
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Gestiona tu suscripción y preferencias
                </p>
              </div>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="space-y-6">
              {/* Subscription Type */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Tipo de Suscripción
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Tu plan actual de suscripción
                  </p>
                </div>
                <Chip
                  color={settings.subscriptionType === "vip" ? "primary" : "default"}
                  variant="flat"
                  size="lg"
                >
                  {settings.subscriptionType === "vip" ? "VIP" : "FREE"}
                </Chip>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 my-4"></div>

              {/* Subscription Status */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Suscripción Activa
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Activar o desactivar tu suscripción
                  </p>
                </div>
                <Switch
                  isSelected={settings.subscriptionActive}
                  onValueChange={(value) => updateSetting("subscriptionActive", value)}
                  color="primary"
                  size="lg"
                />
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 my-4"></div>

              {/* Reminder Frequency */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Frecuencia de Envío de Recordatorios
                </h3>
                <CheckboxGroup
                  value={settings.reminderFrequency ? [settings.reminderFrequency] : []}
                  onValueChange={(values) => {
                    if (values.length > 0) {
                      updateSetting("reminderFrequency", values[0]);
                    } else {
                      updateSetting("reminderFrequency", "");
                    }
                  }}
                  classNames={{
                    base: "gap-2",
                    wrapper: "flex flex-col gap-2",
                  }}
                >
                  {reminderFrequencies.map((frequency) => (
                    <div
                      key={frequency.key}
                      className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        settings.reminderFrequency === frequency.key
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                      }`}
                      onClick={() => updateSetting("reminderFrequency", frequency.key)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          settings.reminderFrequency === frequency.key
                            ? "border-primary bg-primary"
                            : "border-gray-300 dark:border-gray-500"
                        }`}>
                          {settings.reminderFrequency === frequency.key && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {frequency.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </CheckboxGroup>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Communication Preferences */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Preferencias de Comunicación
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Personaliza cómo recibes el contenido
                </p>
              </div>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="space-y-6">
              {/* Communication Style */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Estilo de Comunicación
                </h3>
                <CheckboxGroup
                  value={settings.communicationStyle ? [settings.communicationStyle] : []}
                  onValueChange={(values) => {
                    if (values.length > 0) {
                      updateSetting("communicationStyle", values[0]);
                    } else {
                      updateSetting("communicationStyle", "");
                    }
                  }}
                  classNames={{
                    base: "gap-2",
                    wrapper: "flex flex-col gap-2",
                  }}
                >
                  {communicationStyles.map((style) => (
                    <div
                      key={style.key}
                      className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        settings.communicationStyle === style.key
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                      }`}
                      onClick={() => updateSetting("communicationStyle", style.key)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          settings.communicationStyle === style.key
                            ? "border-primary bg-primary"
                            : "border-gray-300 dark:border-gray-500"
                        }`}>
                          {settings.communicationStyle === style.key && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {style.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </CheckboxGroup>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 my-4"></div>

              {/* Response Type */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Tipo de Respuesta
                </h3>
                <CheckboxGroup
                  value={settings.responseType ? [settings.responseType] : []}
                  onValueChange={(values) => {
                    if (values.length > 0) {
                      updateSetting("responseType", values[0]);
                    } else {
                      updateSetting("responseType", "");
                    }
                  }}
                  classNames={{
                    base: "gap-2",
                    wrapper: "flex flex-col gap-2",
                  }}
                >
                  {responseTypes.map((type) => (
                    <div
                      key={type.key}
                      className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        settings.responseType === type.key
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                      }`}
                      onClick={() => updateSetting("responseType", type.key)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          settings.responseType === type.key
                            ? "border-primary bg-primary"
                            : "border-gray-300 dark:border-gray-500"
                        }`}>
                          {settings.responseType === type.key && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {type.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </CheckboxGroup>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-600 my-4"></div>

              {/* Explanation Type */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Tipo de Explicación
                </h3>
                <CheckboxGroup
                  value={settings.explanationType ? [settings.explanationType] : []}
                  onValueChange={(values) => {
                    if (values.length > 0) {
                      updateSetting("explanationType", values[0]);
                    } else {
                      updateSetting("explanationType", "");
                    }
                  }}
                  classNames={{
                    base: "gap-2",
                    wrapper: "flex flex-col gap-2",
                  }}
                >
                  {explanationTypes.map((type) => (
                    <div
                      key={type.key}
                      className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                        settings.explanationType === type.key
                          ? "border-primary bg-primary/5 text-primary"
                          : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                      }`}
                      onClick={() => updateSetting("explanationType", type.key)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          settings.explanationType === type.key
                            ? "border-primary bg-primary"
                            : "border-gray-300 dark:border-gray-500"
                        }`}>
                          {settings.explanationType === type.key && (
                            <div className="w-2 h-2 bg-white rounded-full"></div>
                          )}
                        </div>
                        <span className="text-gray-900 dark:text-white font-medium">
                          {type.label}
                        </span>
                      </div>
                    </div>
                  ))}
                </CheckboxGroup>
              </div>
            </div>
          </CardBody>
        </Card>
      </motion.div>

      {/* Audio Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Card className="bg-white dark:bg-gray-800 mb-16 shadow-lg border-0">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Configuración de Audio
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Personaliza las respuestas por audio
                </p>
              </div>
            </div>
          </CardHeader>
          <CardBody className="pt-0">
            <div className="space-y-6">
              {/* Audio Response Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    Respuesta por Audio
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Activar respuestas de voz en lugar de texto
                  </p>
                </div>
                <Switch
                  isSelected={settings.audioResponse}
                  onValueChange={(value) => updateSetting("audioResponse", value)}
                  color="primary"
                  size="lg"
                />
              </div>

              {/* Voice Selection */}
              {settings.audioResponse && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="border-t border-gray-200 dark:border-gray-600 my-4"></div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                      Seleccionar Voz
                    </h3>
                    <CheckboxGroup
                      value={[settings.selectedVoice]}
                      onValueChange={(values) => {
                        if (values.length > 0) {
                          updateSetting("selectedVoice", values[0]);
                        }
                      }}
                      classNames={{
                        base: "gap-2",
                        wrapper: "flex flex-col gap-2",
                      }}
                    >
                      {voiceOptions.map((voice) => (
                        <div
                          key={voice.key}
                          className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                            settings.selectedVoice === voice.key
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                          }`}
                          onClick={() => updateSetting("selectedVoice", voice.key)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              settings.selectedVoice === voice.key
                                ? "border-primary bg-primary"
                                : "border-gray-300 dark:border-gray-500"
                            }`}>
                              {settings.selectedVoice === voice.key && (
                                <div className="w-2 h-2 bg-white rounded-full"></div>
                              )}
                            </div>
                            <span className="text-gray-900 dark:text-white font-medium">
                              {voice.label}
                            </span>
                          </div>
                        </div>
                      ))}
                    </CheckboxGroup>
                  </div>
                </motion.div>
              )}
            </div>
          </CardBody>
        </Card>
      </motion.div>
      </div>

      {/* Floating Save Button */}
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        animate={{ 
          opacity: hasChanges() ? 1 : 0, 
          y: hasChanges() ? 0 : 100
        }}
        transition={{ 
          duration: 0.3,
          ease: "easeInOut"
        }}
        className={`fixed bottom-0 left-0 right-0 w-full z-50 ${
          hasChanges() ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <div className="bg-white dark:bg-gray-800 shadow-2xl p-4 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto">
            <Button
              onClick={handleSave}
              isLoading={isLoading}
              className="w-full bg-gradient-to-r from-primary to-purple-600 text-white font-semibold py-4 shadow-lg hover:shadow-xl transition-all duration-300"
              size="lg"
            >
              {isLoading ? "Guardando..." : "Guardar Cambios"}
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
