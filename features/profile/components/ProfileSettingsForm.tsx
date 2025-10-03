"use client";

import { useState, useEffect } from "react";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { Switch } from "@heroui/switch";
import { CheckboxGroup } from "@heroui/checkbox";
import { Card, CardBody, CardHeader } from "@heroui/card";
import { Chip } from "@heroui/chip";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

import {
  UserSubscriptionService,
  UpdateUserSubscriptionFieldsRequest,
} from "../services/userSubscriptionService";

import { useUser } from "@/contexts/UserContext";
import { useNotification } from "@/components/notifications/NotificationProvider";

interface ProfileSettings {
  name: string;
  reminderFrequency: string;
  subscriptionActive: boolean;
  subscriptionType: "free" | "vip";
  communicationStyle: string;
  responseType: string;
  explanationType: string;
  audioResponse: boolean;
  selectedVoice: "male" | "female";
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
  selectedVoice: "female",
};

// These will be populated with translations in the component
const reminderFrequencies = [
  { key: "daily" },
  { key: "weekly" },
  { key: "biweekly" },
  { key: "interdiary" },
  { key: "weekend" },
  { key: "custom" },
];

const communicationStyles = [
  { key: "formal_professional" },
  { key: "friendly_approachable" },
  { key: "inspirational_motivational" },
  { key: "direct_straightforward" },
];

const responseTypes = [{ key: "short" }, { key: "long" }];

const explanationTypes = [{ key: "direct" }, { key: "story_based" }];

const voiceOptions = [
  {
    key: "female",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H5C3.89 1 3 1.89 3 3V21C3 22.11 3.89 23 5 23H11V21H5V3H13V9H21Z" />
      </svg>
    ),
  },
  {
    key: "male",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M9 9C10.29 9 11.5 9.41 12.47 10.11L17.58 5H13V3H21V11H19V6.41L13.89 11.5C14.59 12.5 15 13.7 15 15C15 18.31 12.31 21 9 21S3 18.31 3 15S5.69 9 9 9M9 11A4 4 0 0 0 5 15A4 4 0 0 0 9 19A4 4 0 0 0 13 15A4 4 0 0 0 9 11Z" />
      </svg>
    ),
  },
];

export default function ProfileSettingsForm() {
  const t = useTranslations("settings.profile");
  const { user, updateUser } = useUser();
  const { showNotification } = useNotification();
  const [settings, setSettings] = useState<ProfileSettings>(initialSettings);
  const [originalSettings, setOriginalSettings] =
    useState<ProfileSettings>(initialSettings);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Create arrays with translations
  const translatedReminderFrequencies = reminderFrequencies.map((freq) => ({
    ...freq,
    label: t(`frequencies.${freq.key}`),
  }));

  const translatedCommunicationStyles = communicationStyles.map((style) => ({
    ...style,
    label: t(`communicationStyles.${style.key}`),
  }));

  const translatedResponseTypes = responseTypes.map((type) => ({
    ...type,
    label: t(`responseTypes.${type.key}`),
  }));

  const translatedExplanationTypes = explanationTypes.map((type) => ({
    ...type,
    label: t(`explanationTypes.${type.key}`),
  }));

  const translatedVoiceOptions = voiceOptions.map((voice) => ({
    ...voice,
    label: t(`voices.${voice.key}`),
  }));

  // Función para detectar si hay cambios
  const hasChanges = () => {
    return JSON.stringify(settings) !== JSON.stringify(originalSettings);
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Prepare the data for the API call
      const updateData: UpdateUserSubscriptionFieldsRequest = {
        name: settings.name,
        is_active: settings.subscriptionActive,
        voice: settings.selectedVoice,
        reply_by_audio: settings.audioResponse,
        // Only include fields that have values (not empty strings)
        ...(settings.reminderFrequency && {
          frequency: settings.reminderFrequency,
        }),
        ...(settings.communicationStyle && {
          communication_style: settings.communicationStyle,
        }),
        ...(settings.explanationType && {
          explanation_type: settings.explanationType,
        }),
        ...(settings.responseType && {
          response_detail: settings.responseType as "short" | "long",
        }),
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
        type: "success",
        title: t("notifications.success.title"),
        message: t("notifications.success.message"),
        duration: 4000,
      });
    } catch (error) {
      console.error("Error updating profile:", error);

      // Show error notification
      showNotification({
        type: "error",
        title: t("notifications.error.title"),
        message: t("notifications.error.message"),
        duration: 5000,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = <K extends keyof ProfileSettings>(
    key: K,
    value: ProfileSettings[K],
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  // Load user subscription data
  useEffect(() => {
    const loadUserData = async () => {
      try {
        setIsLoadingData(true);

        // Set user name from context
        if (user?.name) {
          setSettings((prev) => ({ ...prev, name: user.name }));
        }

        // Fetch subscription data
        const subscriptions =
          await UserSubscriptionService.getUserSubscriptions();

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
        console.error("Error loading user data:", error);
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
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4" />
            <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded" />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4" />
            <div className="space-y-4">
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full" />
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4" />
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
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-primary to-purple-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {t("personalInfo.title")}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("personalInfo.description")}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="space-y-4">
                <Input
                  classNames={{
                    inputWrapper:
                      "bg-white/80 dark:bg-gray-700/80 border-0 h-12",
                    label: "text-gray-700 dark:text-gray-300",
                    input: "text-gray-900 dark:text-white",
                  }}
                  label={t("personalInfo.fullName")}
                  placeholder={t("personalInfo.fullNamePlaceholder")}
                  radius="lg"
                  value={settings.name}
                  onChange={(e) => updateSetting("name", e.target.value)}
                />
              </div>
            </CardBody>
          </Card>
        </motion.div>

        {/* Subscription Settings */}
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {t("subscription.title")}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("subscription.description")}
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
                      {t("subscription.type")}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {t("subscription.typeDescription")}
                    </p>
                  </div>
                  <Chip
                    color={
                      settings.subscriptionType === "vip"
                        ? "primary"
                        : "default"
                    }
                    size="lg"
                    variant="flat"
                  >
                    {settings.subscriptionType === "vip" ? "VIP" : "FREE"}
                  </Chip>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-600 my-4" />

                {/* Subscription Status */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                      {t("subscription.active")}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {t("subscription.activeDescription")}
                    </p>
                  </div>
                  <Switch
                    color="primary"
                    isSelected={settings.subscriptionActive}
                    size="lg"
                    onValueChange={(value) =>
                      updateSetting("subscriptionActive", value)
                    }
                  />
                </div>

                <div className="border-t border-gray-200 dark:border-gray-600 my-4" />

                {/* Reminder Frequency */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    {t("subscription.reminderFrequency")}
                  </h3>
                  <CheckboxGroup
                    classNames={{
                      base: "gap-2",
                      wrapper: "flex flex-col gap-2",
                    }}
                    value={
                      settings.reminderFrequency
                        ? [settings.reminderFrequency]
                        : []
                    }
                    onValueChange={(values) => {
                      if (values.length > 0) {
                        updateSetting("reminderFrequency", values[0]);
                      } else {
                        updateSetting("reminderFrequency", "");
                      }
                    }}
                  >
                    {translatedReminderFrequencies.map((frequency) => (
                      <div
                        key={frequency.key}
                        className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                          settings.reminderFrequency === frequency.key
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                        }`}
                        onClick={() =>
                          updateSetting("reminderFrequency", frequency.key)
                        }
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              settings.reminderFrequency === frequency.key
                                ? "border-primary bg-primary"
                                : "border-gray-300 dark:border-gray-500"
                            }`}
                          >
                            {settings.reminderFrequency === frequency.key && (
                              <div className="w-2 h-2 bg-white rounded-full" />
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
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="bg-white dark:bg-gray-800 shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {t("communication.title")}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("communication.description")}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardBody className="pt-0">
              <div className="space-y-6">
                {/* Communication Style */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    {t("communication.style")}
                  </h3>
                  <CheckboxGroup
                    classNames={{
                      base: "gap-2",
                      wrapper: "flex flex-col gap-2",
                    }}
                    value={
                      settings.communicationStyle
                        ? [settings.communicationStyle]
                        : []
                    }
                    onValueChange={(values) => {
                      if (values.length > 0) {
                        updateSetting("communicationStyle", values[0]);
                      } else {
                        updateSetting("communicationStyle", "");
                      }
                    }}
                  >
                    {translatedCommunicationStyles.map((style) => (
                      <div
                        key={style.key}
                        className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                          settings.communicationStyle === style.key
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                        }`}
                        onClick={() =>
                          updateSetting("communicationStyle", style.key)
                        }
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              settings.communicationStyle === style.key
                                ? "border-primary bg-primary"
                                : "border-gray-300 dark:border-gray-500"
                            }`}
                          >
                            {settings.communicationStyle === style.key && (
                              <div className="w-2 h-2 bg-white rounded-full" />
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

                <div className="border-t border-gray-200 dark:border-gray-600 my-4" />

                {/* Response Type */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    {t("communication.responseType")}
                  </h3>
                  <CheckboxGroup
                    classNames={{
                      base: "gap-2",
                      wrapper: "flex flex-col gap-2",
                    }}
                    value={settings.responseType ? [settings.responseType] : []}
                    onValueChange={(values) => {
                      if (values.length > 0) {
                        updateSetting("responseType", values[0]);
                      } else {
                        updateSetting("responseType", "");
                      }
                    }}
                  >
                    {translatedResponseTypes.map((type) => (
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
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              settings.responseType === type.key
                                ? "border-primary bg-primary"
                                : "border-gray-300 dark:border-gray-500"
                            }`}
                          >
                            {settings.responseType === type.key && (
                              <div className="w-2 h-2 bg-white rounded-full" />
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

                <div className="border-t border-gray-200 dark:border-gray-600 my-4" />

                {/* Explanation Type */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                    {t("communication.explanationType")}
                  </h3>
                  <CheckboxGroup
                    classNames={{
                      base: "gap-2",
                      wrapper: "flex flex-col gap-2",
                    }}
                    value={
                      settings.explanationType ? [settings.explanationType] : []
                    }
                    onValueChange={(values) => {
                      if (values.length > 0) {
                        updateSetting("explanationType", values[0]);
                      } else {
                        updateSetting("explanationType", "");
                      }
                    }}
                  >
                    {translatedExplanationTypes.map((type) => (
                      <div
                        key={type.key}
                        className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${
                          settings.explanationType === type.key
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                        }`}
                        onClick={() =>
                          updateSetting("explanationType", type.key)
                        }
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              settings.explanationType === type.key
                                ? "border-primary bg-primary"
                                : "border-gray-300 dark:border-gray-500"
                            }`}
                          >
                            {settings.explanationType === type.key && (
                              <div className="w-2 h-2 bg-white rounded-full" />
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
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card className="bg-white dark:bg-gray-800 mb-16 shadow-lg border-0">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {t("audio.title")}
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("audio.description")}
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
                      {t("audio.audioResponse")}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {t("audio.audioResponseDescription")}
                    </p>
                  </div>
                  <Switch
                    color="primary"
                    isSelected={settings.audioResponse}
                    size="lg"
                    onValueChange={(value) =>
                      updateSetting("audioResponse", value)
                    }
                  />
                </div>

                {/* Voice Selection */}
                {settings.audioResponse && (
                  <motion.div
                    animate={{ opacity: 1, height: "auto" }}
                    initial={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="border-t border-gray-200 dark:border-gray-600 my-4" />
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                        {t("audio.selectVoice")}
                      </h3>
                      <CheckboxGroup
                        classNames={{
                          base: "gap-2",
                          wrapper: "flex flex-col gap-2",
                        }}
                        value={[settings.selectedVoice]}
                        onValueChange={(values) => {
                          if (values.length > 0) {
                            updateSetting(
                              "selectedVoice",
                              values[0] as "male" | "female",
                            );
                          }
                        }}
                      >
                        {translatedVoiceOptions.map((voice) => (
                          <div
                            key={voice.key}
                            className={`p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                              settings.selectedVoice === voice.key
                                ? "border-primary bg-primary/5 text-primary"
                                : "border-gray-200 dark:border-gray-600 hover:border-primary/50"
                            }`}
                            onClick={() =>
                              updateSetting(
                                "selectedVoice",
                                voice.key as "male" | "female",
                              )
                            }
                          >
                            <div className="flex items-center gap-4">
                              <div
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                                  settings.selectedVoice === voice.key
                                    ? "border-primary bg-primary"
                                    : "border-gray-300 dark:border-gray-500"
                                }`}
                              >
                                {settings.selectedVoice === voice.key ? (
                                  <div className="w-3 h-3 bg-white rounded-full" />
                                ) : null}
                              </div>
                              <div className="flex items-center gap-2">
                                <div className="text-gray-600 dark:text-gray-400">
                                  {voice.icon}
                                </div>
                                <span className="text-gray-900 dark:text-white font-medium">
                                  {voice.label}
                                </span>
                              </div>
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
        animate={{
          opacity: hasChanges() ? 1 : 0,
          y: hasChanges() ? 0 : 100,
        }}
        className={`fixed bottom-0 left-0 right-0 w-full z-50 ${
          hasChanges() ? "pointer-events-auto" : "pointer-events-none"
        }`}
        initial={{ opacity: 0, y: 100 }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
      >
        <div className="bg-white dark:bg-gray-800 shadow-2xl p-4 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto">
            <Button
              className="w-full bg-gradient-to-r from-primary to-purple-600 text-white font-semibold py-4 shadow-lg hover:shadow-xl transition-all duration-300"
              isLoading={isLoading}
              size="lg"
              onClick={handleSave}
            >
              {isLoading ? t("buttons.saving") : t("buttons.saveChanges")}
            </Button>
          </div>
        </div>
      </motion.div>
    </>
  );
}
