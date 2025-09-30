"use client";

import { useState } from "react";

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
} from "@/features/dashboard/components";

export default function Dashboard() {
  const {
    roadmaps,
    filteredRoadmaps,
    setFilteredRoadmaps,
    loading,
    error,
    refetch,
    addRoadmap,
    deleteRoadmap,
  } = useDashboard();
  const [activeTab, setActiveTab] = useState<
    "my-roadmaps" | "related-roadmaps"
  >("my-roadmaps");
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);

  const {
    relatedRoadmaps,
    loading: relatedLoading,
    error: relatedError,
    removeRoadmap,
  } = useRelatedRoadmaps(selectedTopicId, roadmaps);

  const handleTabChange = (tab: "my-roadmaps" | "related-roadmaps") => {
    setActiveTab(tab);
    if (tab === "related-roadmaps" && roadmaps.length > 0) {
      // Usar el topic_id del primer roadmap como ejemplo
      setSelectedTopicId(roadmaps[0].topic_id);
    }
  };

  const handleSubscribe = (roadmapId: number) => {
    // Remover de la lista de roadmaps relacionados
    removeRoadmap(roadmapId);

    // TODO: Cuando el endpoint real esté disponible, aquí se haría la llamada a la API
    // Por ahora simulamos agregando el roadmap a la lista del usuario
    const subscribedRoadmap = relatedRoadmaps.find(
      (roadmap) => roadmap.roadmap_id === roadmapId,
    );

    if (subscribedRoadmap) {
      // Convertir RelatedRoadmap a Roadmap para agregarlo a la lista del usuario
      const newUserRoadmap = {
        roadmap_id: subscribedRoadmap.roadmap_id,
        name: subscribedRoadmap.name || "Roadmap sin nombre",
        topic_id: subscribedRoadmap.topic_id,
        difficulty: subscribedRoadmap.difficulty,
        created_by: subscribedRoadmap.created_by,
        topic_name: `Topic ${subscribedRoadmap.topic_id}`, // Placeholder
        units: [],
        total_units: subscribedRoadmap.roadmap_units.length,
        completed_units: 0,
        completion_percentage: 0,
        units_by_status: {
          completed: [],
          in_progress: [],
          not_started: subscribedRoadmap.roadmap_units.map(
            (unit) => unit.unit_id,
          ),
        },
      };

      // Agregar a la lista de roadmaps del usuario
      addRoadmap(newUserRoadmap);
    }
  };

  if (loading) {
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

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader />
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 text-center">
              <div className="text-red-600 dark:text-red-400 text-lg font-semibold mb-2">
                Error al cargar el dashboard
              </div>
              <div className="text-red-500 dark:text-red-300">{error}</div>
              <button
                className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                onClick={refetch}
              >
                Reintentar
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
              Mi Dashboard de Aprendizaje
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Continúa tu viaje de aprendizaje con estos roadmaps personalizados
            </p>
          </div>

          {/* Stats Overview */}
          {roadmaps.length > 0 && (
            <div className="mb-8">
              <StatsCard roadmaps={roadmaps} />
            </div>
          )}

          {/* Detailed Stats */}
          {roadmaps.length > 0 && <DetailedStats roadmaps={roadmaps} />}

          <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Mis Rutas de Aprendizaje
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
                    Mis Rutas
                  </button>
                  <button
                    className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === "related-roadmaps"
                        ? "border-primary text-primary"
                        : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300"
                    }`}
                    onClick={() => handleTabChange("related-roadmaps")}
                  >
                    Otras Rutas
                  </button>
                </nav>
              </div>
            </div>
          )}

          {/* Tab Content */}
          {activeTab === "my-roadmaps" ? (
            <>
              {/* Difficulty Filter */}
              {roadmaps.length > 0 && (
                <DifficultyFilter
                  roadmaps={roadmaps}
                  onFilterChange={setFilteredRoadmaps}
                />
              )}

              {/* Roadmaps Grid */}
              {filteredRoadmaps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRoadmaps.map((roadmap) => (
                    <RoadmapCard 
                      key={roadmap.roadmap_id} 
                      roadmap={roadmap} 
                      onDelete={deleteRoadmap}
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
                      No se encontraron roadmaps
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      No hay roadmaps que coincidan con el filtro seleccionado.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
                    <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">
                      📚
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      No tienes roadmaps disponibles
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Parece que aún no tienes roadmaps asignados. Contacta con
                      tu instructor para obtener acceso.
                    </p>
                    <button className="bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                      Explorar Roadmaps
                    </button>
                  </div>
                </div>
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
                      Error al cargar roadmaps relacionados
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
                      No hay roadmaps relacionados
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      No se encontraron roadmaps relacionados con tus temas de
                      interés.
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
