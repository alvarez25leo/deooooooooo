"use client";

import { useDashboard } from "@/features/dashboard/hooks/useDashboard";
import { RoadmapCard, StatsCard, LoadingSkeleton, DifficultyFilter, DetailedStats, DashboardHeader } from "@/features/dashboard/components";

export default function Dashboard() {
  const { roadmaps, filteredRoadmaps, setFilteredRoadmaps, loading, error, refetch } = useDashboard();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <DashboardHeader />
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header skeleton */}
          <div className="mb-8 animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-64 mb-2"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-96"></div>
          </div>
          
          {/* Stats skeleton */}
          <div className="mb-8 animate-pulse">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-48 mb-4"></div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
                <div className="h-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
              </div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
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
            <div className="text-red-500 dark:text-red-300">
              {error}
            </div>
            <button 
              onClick={refetch}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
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
        {roadmaps.length > 0 && (
          <DetailedStats roadmaps={roadmaps} />
        )}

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
              <RoadmapCard key={roadmap.roadmap_id} roadmap={roadmap} />
            ))}
          </div>
        ) : roadmaps.length > 0 ? (
          <div className="text-center py-12">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 border border-gray-200 dark:border-gray-700">
              <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">🔍</div>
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
              <div className="text-gray-400 dark:text-gray-500 text-6xl mb-4">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No tienes roadmaps disponibles
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Parece que aún no tienes roadmaps asignados. Contacta con tu instructor para obtener acceso.
              </p>
              <button className="bg-primary hover:bg-primary/90 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                Explorar Roadmaps
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
