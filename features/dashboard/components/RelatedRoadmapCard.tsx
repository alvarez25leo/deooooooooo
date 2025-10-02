import { useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";

import { RelatedRoadmap } from "../interfaces/roadmap";
import { subscribeToRoadmap } from "../services/roadmaps";

import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";

const capitalizeText = (text: string) => {
  return text
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
};

interface RelatedRoadmapCardProps {
  roadmap: RelatedRoadmap;
  onSubscribe: (roadmapId: number) => void;
}

export function RelatedRoadmapCard({
  roadmap,
  onSubscribe,
}: RelatedRoadmapCardProps) {
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubscribe = async () => {
    try {
      setIsSubscribing(true);
      const token = CookiesClient.get(CookiesKey.AccessToken);

      if (!token) {
        console.error("No se encontró el token de acceso");

        return;
      }

      const response = await subscribeToRoadmap(token, roadmap.roadmap_id);

      if (response.success) {
        onSubscribe(roadmap.roadmap_id);
      } else {
        console.error("Error al suscribirse:", response.error);
      }
    } catch (error) {
      console.error("Error al suscribirse al roadmap:", error);
    } finally {
      setIsSubscribing(false);
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
            {roadmap.name?.trim() || "Roadmap sin nombre"}
          </h3>
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(roadmap.difficulty)}`}
          >
            {roadmap.difficulty.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="mb-4">
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore.
        </p>
      </div>

      {/* Units Info */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>Total de unidades</span>
          <span className="font-medium">{roadmap.roadmap_units.length}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <button
          className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-primary disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-opacity-50 disabled:transform-none disabled:cursor-not-allowed"
          disabled={isSubscribing}
          onClick={handleSubscribe}
        >
          {isSubscribing ? "Suscribiendo..." : "Suscribirse"}
        </button>

        <button
          className="w-full bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-2.5 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50"
          onClick={handleOpenModal}
        >
          Ver Roadmap
        </button>
      </div>

      {/* Modal */}
      <Modal
        classNames={{
          body: "py-6",
          header: "pb-2",
          base: "max-h-[90vh]",
        }}
        isOpen={isModalOpen}
        radius="lg"
        size="2xl"
        onOpenChange={setIsModalOpen}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                <h2 className="text-xl font-bold text-gray-900">
                  {roadmap.name?.trim() || "Roadmap sin nombre"}
                </h2>
                <p className="text-sm text-gray-600">
                  {roadmap.roadmap_units.length} unidades • Dificultad:{" "}
                  {roadmap.difficulty.toUpperCase()}
                </p>
              </ModalHeader>

              <ModalBody>
                <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                  {roadmap.roadmap_units.length > 0 ? (
                    roadmap.roadmap_units
                      .sort((a, b) => a.order - b.order)
                      .map((unit, index) => (
                        <div
                          key={unit.unit_id}
                          className="rounded-lg border border-gray-200 bg-gray-50 transition-all duration-200 hover:shadow-sm"
                        >
                          <div className="flex items-center gap-3 p-3">
                            <div className="flex-shrink-0">
                              <span className="text-lg">
                                {unit.exam_id ? "📝" : "📚"}
                              </span>
                            </div>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-gray-900">
                                  {unit.exam_id
                                    ? `Examen ${unit.level}`
                                    : unit.word_text 
                                      ? capitalizeText(unit.word_text)
                                      : `Unidad ${unit.order}`}
                                </h3>
                                <span className="text-xs font-medium text-gray-500">
                                  Nivel {unit.level}
                                </span>
                              </div>

                              {unit.word_meaning && (
                                <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                  {unit.word_meaning}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-400 text-4xl mb-2">📚</div>
                      <p className="text-gray-600">
                        No hay unidades disponibles para este roadmap
                      </p>
                    </div>
                  )}
                </div>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
