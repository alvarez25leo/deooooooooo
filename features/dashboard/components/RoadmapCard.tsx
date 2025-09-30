import { useState } from "react";

import { Roadmap } from "../interfaces/roadmap";

import RoadmapModal from "./RoadmapModal";
import DeleteRoadmapModal from "./DeleteRoadmapModal";
import TrashIcon from "@/common/icons/trash/TrashIcon";

interface RoadmapCardProps {
  roadmap: Roadmap;
  onDelete?: (roadmapId: number) => void;
}

export function RoadmapCard({ roadmap, onDelete }: RoadmapCardProps) {
  const PHONE_BOT = "51947199081";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleWhatsApp = () => {
    window.open(`https://api.whatsapp.com/send/?phone=${PHONE_BOT}`, "_blank");
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!onDelete) return;
    
    setIsDeleting(true);
    try {
      await onDelete(roadmap.roadmap_id);
    } catch (error) {
      console.error("Error deleting roadmap:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 50) return "bg-yellow-500";
    if (percentage >= 20) return "bg-orange-500";

    return "bg-red-500";
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {roadmap.name.trim()}
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {roadmap.topic_name.trim()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(roadmap.difficulty)}`}
          >
            {roadmap.difficulty.toUpperCase()}
          </span>
          {onDelete && (
            <button
              onClick={handleDeleteClick}
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
              title="Eliminar ruta de aprendizaje"
            >
              <TrashIcon fill="currentColor" />
            </button>
          )}
        </div>
      </div>

      {/* Progress Section */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Progreso
          </span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {roadmap.completion_percentage.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
          <div
            className={`h-2.5 rounded-full transition-all duration-500 ${getProgressColor(roadmap.completion_percentage)}`}
            style={{ width: `${roadmap.completion_percentage}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>{roadmap.completed_units} completadas</span>
          <span>{roadmap.total_units} total</span>
        </div>
      </div>

      {/* Units Status */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="text-lg font-bold text-green-600 dark:text-green-400">
            {roadmap.units_by_status.completed.length}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Completadas
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
            {roadmap.units_by_status.in_progress.length}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            En Progreso
          </div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-gray-600 dark:text-gray-400">
            {roadmap.units_by_status.not_started.length}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Pendientes
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <button
          className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-primary text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50"
          onClick={handleWhatsApp}
        >
          Continuar Aprendiendo
        </button>

        <button
          className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50"
          onClick={handleOpenModal}
        >
          Ver Ruta de Aprendizaje
        </button>
      </div>

      {/* Modals */}
      <RoadmapModal
        isOpen={isModalOpen}
        roadmap={roadmap}
        onOpenChange={setIsModalOpen}
      />
      
      <DeleteRoadmapModal
        isOpen={isDeleteModalOpen}
        roadmap={roadmap}
        onOpenChange={setIsDeleteModalOpen}
        onConfirmDelete={handleConfirmDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}
