"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";

import { useDashboard } from "@/features/dashboard/hooks/useDashboard";
import { useRelatedRoadmaps } from "@/features/dashboard/hooks/useRelatedRoadmaps";
import {
  RoadmapCard,
  RelatedRoadmapCard,
  StatsCard,
  LoadingSkeleton,
  DifficultyFilter,
  DetailedStats,
  DashboardHeader,
  TopicTabs,
  AddTopicModal,
  StreaksCard,
} from "@/features/dashboard/components";
import {
  getUserTopics,
  changeUserRoadmap,
} from "@/features/dashboard/services/roadmaps";
import { UserTopic } from "@/features/dashboard/interfaces/topic";
import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

export default function Dashboard() {
  const t = useTranslations("dashboard");
  const [topics, setTopics] = useState<UserTopic[]>([]);
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [topicsLoading, setTopicsLoading] = useState(true);
  const [topicsError, setTopicsError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<
    "my-roadmaps" | "related-roadmaps"
  >("my-roadmaps");
  const [isAddTopicModalOpen, setIsAddTopicModalOpen] = useState(false);
  const [isChangingRoadmap, setIsChangingRoadmap] = useState(false);
  const [roadmapChangeError, setRoadmapChangeError] = useState<string | null>(
    null,
  );

  // Fetch topics on mount
  useEffect(() => {
    const fetchTopics = async () => {
      try {
        setTopicsLoading(true);
        const token = CookiesClient.get(CookiesKey.AccessToken);

        if (!token) {
          setTopicsError(t("errors.noAccessToken"));
          return;
        }

        const response = await getUserTopics(token);
        console.log("📚 Dashboard: Topics recibidos:", response);

        if (response && response.length > 0) {
          setTopics(response);
          // Set the first topic as default
          const firstTopicId = response[0].topic_id;
          console.log(
            "🎯 Dashboard: Seleccionando primer topic:",
            firstTopicId,
          );
          setSelectedTopicId(firstTopicId);
        } else {
          setTopicsError(t("errors.noTopicsFound"));
        }
      } catch (err) {
        console.error("Error fetching topics:", err);
        setTopicsError(t("errors.loadTopicsGeneric"));
      } finally {
        setTopicsLoading(false);
      }
    };

    fetchTopics();
  }, []);

  const {
    roadmaps,
    filteredRoadmaps,
    setFilteredRoadmaps,
    loading,
    error,
    refetch,
    addRoadmap,
    deleteRoadmap,
    currentRoadmapId,
  } = useDashboard(selectedTopicId);

  const {
    relatedRoadmaps,
    loading: relatedLoading,
    error: relatedError,
    removeRoadmap,
  } = useRelatedRoadmaps(selectedTopicId, roadmaps);

  const handleTabChange = (tab: "my-roadmaps" | "related-roadmaps") => {
    setActiveTab(tab);
  };

  const handleTopicChange = (topicId: number) => {
    setSelectedTopicId(topicId);
  };

  const handleAddTopicClick = () => {
    setIsAddTopicModalOpen(true);
  };

  const handleTopicAdded = (newTopic: UserTopic) => {
    setTopics((prev) => [...prev, newTopic]);
    setSelectedTopicId(newTopic.topic_id);
    setIsAddTopicModalOpen(false);
  };

  const handleTopicRemoved = (topicId: number) => {
    setTopics((prev) => prev.filter((topic) => topic.topic_id !== topicId));

    // Si el tópico removido es el seleccionado, cambiar al primero disponible
    if (selectedTopicId === topicId) {
      const remainingTopics = topics.filter((t) => t.topic_id !== topicId);
      if (remainingTopics.length > 0) {
        setSelectedTopicId(remainingTopics[0].topic_id);
      } else {
        setSelectedTopicId(null);
      }
    }
  };

  const handleSubscribe = async (roadmapId: number) => {
    // Remover de la lista de roadmaps relacionados
    removeRoadmap(roadmapId);

    // Refetch los roadmaps del usuario para obtener los datos actualizados desde el servidor
    // Esto asegura que tengamos los datos correctos después de la suscripción
    await refetch();
  };

  const handleRoadmapSelect = async (roadmapId: number) => {
    try {
      setIsChangingRoadmap(true);
      setRoadmapChangeError(null);

      const token = CookiesClient.get(CookiesKey.AccessToken);

      if (!token) {
        setRoadmapChangeError(t("errors.noAccessToken"));
        return;
      }

      const response = await changeUserRoadmap(token, roadmapId);

      if (response.success) {
        // Refetch roadmaps to get updated data including new current_roadmap_id
        await refetch();
      } else {
        setRoadmapChangeError(response.error || t("errors.changeRoadmapError"));
      }
    } catch (error) {
      console.error("Error changing roadmap:", error);
      setRoadmapChangeError(t("errors.changeRoadmapGeneric"));
    } finally {
      setIsChangingRoadmap(false);
    }
  };

  if (topicsLoading || (selectedTopicId && loading)) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader />
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header skeleton */}
            <div className="mb-8 animate-pulse">
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-64 mb-2" />
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-96" />
            </div>

            {/* Stats skeleton */}
            <div className="mb-8 animate-pulse">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4" />
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded" />
                  <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded" />
                </div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2" />
                <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full" />
              </div>
            </div>

            <LoadingSkeleton count={6} />
          </div>
        </div>
      </div>
    );
  }

  if (topicsError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader />
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
              <div className="text-red-600 dark:text-red-400 text-lg font-semibold mb-2">
                {t("errors.loadTopicsError")}
              </div>
              <div className="text-red-500 dark:text-red-300">
                {topicsError}
              </div>
              <button
                className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                onClick={() => window.location.reload()}
              >
                {t("retry")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader />
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
              <div className="text-red-600 dark:text-red-400 text-lg font-semibold mb-2">
                {t("error")}
              </div>
              <div className="text-red-500 dark:text-red-300">{error}</div>
              <button
                className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                onClick={refetch}
              >
                {t("retry")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Dashboard Header */}
      <DashboardHeader />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {t("title")}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{t("subtitle")}</p>
          </div>

          {/* Topic Tabs o Estado Vacío */}
          {topics.length > 0 && selectedTopicId ? (
            <TopicTabs
              topics={topics}
              selectedTopicId={selectedTopicId}
              onTopicChange={handleTopicChange}
              onAddTopicClick={handleAddTopicClick}
            />
          ) : (
            !topicsLoading && (
              <div className="mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 border border-gray-200 dark:border-gray-700 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="text-6xl mb-4">📚</div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                      {t("emptyStates.noTopics.title")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                      {t("emptyStates.noTopics.description")}
                    </p>
                    <button
                      onClick={handleAddTopicClick}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-brand text-white font-semibold px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2.5}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      {t("emptyStates.noTopics.button")}
                    </button>
                  </div>
                </div>
              </div>
            )
          )}
          <AddTopicModal
            isOpen={isAddTopicModalOpen}
            onClose={() => setIsAddTopicModalOpen(false)}
            userTopics={topics}
            onTopicAdded={handleTopicAdded}
            onTopicRemoved={handleTopicRemoved}
          />
          {/* Add Topic Modal */}

          {/* Stats Overview */}
          {roadmaps.length > 0 && (
            <div className="mb-8">
              <StatsCard roadmaps={roadmaps} />
            </div>
          )}

          {/* Detailed Stats */}
          {roadmaps.length > 0 && <DetailedStats roadmaps={roadmaps} />}

          {/* Streaks Section - Full Width */}
          {roadmaps.length > 0 && (
            <div className="mb-8">
              <StreaksCard roadmaps={roadmaps} />
            </div>
          )}

          {/* Roadmap Change Error */}
          {roadmapChangeError && (
            <div className="mb-6">
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800 dark:text-red-200">
                      {t("changeRoadmap.errorTitle")}
                    </h3>
                    <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                      {roadmapChangeError}
                    </div>
                  </div>
                  <div className="ml-auto pl-3">
                    <div className="-mx-1.5 -my-1.5">
                      <button
                        onClick={() => setRoadmapChangeError(null)}
                        className="inline-flex bg-red-50 dark:bg-red-900/20 rounded-md p-1.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-red-50 dark:focus:ring-offset-red-900/20 focus:ring-red-600"
                      >
                        <span className="sr-only">
                          {t("changeRoadmap.dismiss")}
                        </span>
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {t("sections.myLearningPaths")}
          </h4>
          {/* Tabs */}
          {roadmaps.length > 0 && (
            <div className="mb-8">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="-mb-px flex space-x-8">
                  <button
                    className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "my-roadmaps"
                        ? "border-primary text-primary"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                    onClick={() => handleTabChange("my-roadmaps")}
                  >
                    {t("tabs.myRoadmaps")}
                  </button>
                  <button
                    className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "related-roadmaps"
                        ? "border-primary text-primary"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                    onClick={() => handleTabChange("related-roadmaps")}
                  >
                    {t("tabs.otherRoadmaps")}
                  </button>
                </nav>
              </div>
            </div>
          )}

          {/* Tab Content */}
          {activeTab === "my-roadmaps" ? (
            <>
              {/* Difficulty Filter */}
              {/* {roadmaps.length > 0 && (
                <DifficultyFilter
                  roadmaps={roadmaps}
                  onFilterChange={setFilteredRoadmaps}
                />
              )} */}

              {/* Roadmaps Grid */}
              {filteredRoadmaps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRoadmaps.map((roadmap) => (
                    <RoadmapCard
                      key={roadmap.roadmap_id}
                      roadmap={roadmap}
                      onDelete={deleteRoadmap}
                      isSelected={currentRoadmapId === roadmap.roadmap_id}
                      onSelect={() => handleRoadmapSelect(roadmap.roadmap_id)}
                      isLoading={isChangingRoadmap}
                    />
                  ))}
                </div>
              ) : roadmaps.length > 0 ? (
                <div className="text-center py-12">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                    <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
                      🔍
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {t("emptyStates.noRoadmaps.title")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {t("emptyStates.noRoadmaps.description")}
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Mostrar roadmaps disponibles cuando el usuario no tenga ninguno */}
                  {relatedLoading ? (
                    <LoadingSkeleton count={6} />
                  ) : relatedError ? (
                    <div className="text-center py-12">
                      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
                          📚
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {t("emptyStates.noRoadmapsAvailable.title")}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {t("emptyStates.noRoadmapsAvailable.description")}
                        </p>
                      </div>
                    </div>
                  ) : relatedRoadmaps.length > 0 ? (
                    <>
                      <div className="text-center mb-8">
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
                          <div className="text-blue-600 dark:text-blue-400 text-4xl mb-3">
                            🎯
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                            {t("sections.availableRoadmaps")}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {t("sections.availableRoadmapsDescription")}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relatedRoadmaps.map((roadmap) => (
                          <RelatedRoadmapCard
                            key={roadmap.roadmap_id}
                            roadmap={roadmap}
                            onSubscribe={handleSubscribe}
                          />
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                        <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
                          📚
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                          {t("emptyStates.noRoadmapsAvailable.title")}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {t("emptyStates.noRoadmapsAvailable.description")}
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          ) : (
            <>
              {/* Related Roadmaps */}
              {relatedLoading ? (
                <LoadingSkeleton count={6} />
              ) : relatedError ? (
                <div className="text-center py-12">
                  <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-8">
                    <div className="text-red-600 dark:text-red-400 text-6xl mb-4">
                      ⚠️
                    </div>
                    <h3 className="text-xl font-semibold text-red-900 dark:text-red-100 mb-2">
                      {t("errors.loadRelatedRoadmapsError")}
                    </h3>
                    <p className="text-red-700 dark:text-red-300">
                      {relatedError}
                    </p>
                  </div>
                </div>
              ) : relatedRoadmaps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {relatedRoadmaps.map((roadmap) => (
                    <RelatedRoadmapCard
                      key={roadmap.roadmap_id}
                      roadmap={roadmap}
                      onSubscribe={handleSubscribe}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                    <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
                      🔍
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {t("emptyStates.noRelatedRoadmaps.title")}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {t("emptyStates.noRelatedRoadmaps.description")}
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
