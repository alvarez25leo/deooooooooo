"use client";
import React, { useState } from "react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";

import { Roadmap, Unit } from "../interfaces/roadmap";

import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import ArrowDownIcon from "@/common/icons/arrows/ArrowDownIcon";
import LockIcon from "@/common/icons/lock/LockIcon";

interface RoadmapModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  roadmap: Roadmap;
}

export default function RoadmapModal({
  isOpen,
  onOpenChange,
  roadmap,
}: RoadmapModalProps) {
  const [expandedUnits, setExpandedUnits] = useState<Set<number>>(new Set());

  const toggleUnitExpansion = (unitId: number, unit: Unit) => {
    // No permitir expansión si la unidad está pendiente
    if (unit.completion_percentage === 0 && !unit.is_completed) {
      return;
    }

    setExpandedUnits((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(unitId)) {
        newSet.delete(unitId);
      } else {
        newSet.add(unitId);
      }

      return newSet;
    });
  };
  const getUnitStatusIcon = (unit: Unit) => {
    if (unit.is_completed) {
      return <span className="text-lg">✅</span>;
    }
    if (unit.completion_percentage > 0) {
      return <span className="text-lg">🔄</span>;
    }
    // Para unidades pendientes, mostrar candado
    return <LockIcon fill="#9CA3AF" />;
  };

  const getUnitStatusColor = (unit: Unit) => {
    if (unit.is_completed) {
      return "border-green-200 bg-green-50";
    }
    if (unit.completion_percentage > 0) {
      return "border-blue-200 bg-blue-50";
    }

    return "border-gray-200 bg-gray-50";
  };

  const getUnitStatusText = (unit: Unit) => {
    if (unit.is_completed) {
      return "Completada";
    }
    if (unit.completion_percentage > 0) {
      return "En Progreso";
    }

    return "Pendiente";
  };

  const getUnitStatusTextColor = (unit: Unit) => {
    if (unit.is_completed) {
      return "text-green-700";
    }
    if (unit.completion_percentage > 0) {
      return "text-blue-700";
    }

    return "text-gray-600";
  };

  const capitalizeText = (text: string) => {
    return text
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
  };

  return (
    <Modal
      classNames={{
        body: "py-6",
        header: "pb-2",
        base: "max-h-[90vh]",
      }}
      isOpen={isOpen}
      radius="lg"
      size="2xl"
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <h2 className="text-xl font-bold text-gray-900">
                {roadmap.name}
              </h2>
              <p className="text-sm text-gray-600">
                {roadmap.topic_name} • {roadmap.total_units} unidades
              </p>
            </ModalHeader>

            <ModalBody>
              <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                {roadmap.units
                  .sort((a: Unit, b: Unit) => a.order - b.order)
                  .map((unit: Unit, index: number) => {
                    const isExpanded = expandedUnits.has(unit.unit_id);

                    return (
                      <div
                        key={unit.unit_id}
                        className={`rounded-lg border ${getUnitStatusColor(unit)} transition-all duration-200 hover:shadow-sm`}
                      >
                        <div
                          className={`flex items-center gap-3 p-3 ${
                            unit.completion_percentage === 0 &&
                            !unit.is_completed
                              ? "cursor-not-allowed opacity-75"
                              : "cursor-pointer"
                          }`}
                          onClick={() =>
                            toggleUnitExpansion(unit.unit_id, unit)
                          }
                        >
                          <div className="flex-shrink-0">
                            {getUnitStatusIcon(unit)}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <h3 className="text-sm font-medium text-gray-900 truncate">
                                {unit.word_info?.word_text ||
                                unit.word_info?.word
                                  ? capitalizeText(
                                      unit.word_info.word_text ||
                                        unit.word_info.word,
                                    )
                                  : `Unidad ${unit.order}`}
                              </h3>
                              <span
                                className={`text-xs font-medium ${getUnitStatusTextColor(unit)}`}
                              >
                                {getUnitStatusText(unit)}
                              </span>
                            </div>

                            {unit.word_info && unit.word_info.word_meaning && (
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                {unit.word_info.word_meaning ||
                                  `Significado: ${capitalizeText(unit.word_info?.word_meaning || "")}`}
                              </p>
                            )}

                            {unit.exam_info && (
                              <p className="text-xs text-gray-600 mt-1">
                                Examen{" "}
                                {unit.exam_info.is_completed
                                  ? "completado"
                                  : "pendiente"}
                              </p>
                            )}

                            {unit.completion_percentage > 0 &&
                              unit.completion_percentage < 100 && (
                                <div className="mt-2">
                                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                                    <span>Progreso</span>
                                    <span>
                                      {unit.completion_percentage.toFixed(0)}%
                                    </span>
                                  </div>
                                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                                    <div
                                      className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                                      style={{
                                        width: `${unit.completion_percentage}%`,
                                      }}
                                    />
                                  </div>
                                </div>
                              )}
                          </div>

                          <div className="flex-shrink-0">
                            {unit.completion_percentage === 0 &&
                            !unit.is_completed ? (
                              <LockIcon fill="#9CA3AF" />
                            ) : isExpanded ? (
                              <ArrowDownIcon fill="#9CA3AF" />
                            ) : (
                              <ArrowRightIcon fill="#9CA3AF" />
                            )}
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="px-3 pb-3 border-t border-gray-200 bg-gray-50/50">
                            <div className="pt-3">
                              <h4 className="text-sm font-medium text-gray-900 mb-2">
                                Detalles de la Unidad
                              </h4>
                              <p className="text-sm text-gray-600 leading-relaxed">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua. Ut
                                enim ad minim veniam, quis nostrud exercitation
                                ullamco laboris nisi ut aliquip ex ea commodo
                                consequat. Duis aute irure dolor in
                                reprehenderit in voluptate velit esse cillum
                                dolore eu fugiat nulla pariatur.
                              </p>
                              <p className="text-sm text-gray-600 leading-relaxed mt-2">
                                Excepteur sint occaecat cupidatat non proident,
                                sunt in culpa qui officia deserunt mollit anim
                                id est laborum. Sed ut perspiciatis unde omnis
                                iste natus error sit voluptatem accusantium
                                doloremque laudantium.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
