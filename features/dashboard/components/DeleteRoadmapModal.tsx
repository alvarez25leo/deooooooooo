"use client";
import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";

import { Roadmap } from "../interfaces/roadmap";

import TrashIcon from "@/common/icons/trash/TrashIcon";

interface DeleteRoadmapModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  roadmap: Roadmap | null;
  onConfirmDelete: () => void;
  isLoading?: boolean;
}

export default function DeleteRoadmapModal({
  isOpen,
  onOpenChange,
  roadmap,
  onConfirmDelete,
  isLoading = false,
}: DeleteRoadmapModalProps) {
  const handleConfirm = () => {
    onConfirmDelete();
    onOpenChange(false);
  };

  return (
    <Modal
      classNames={{
        body: "py-6",
        header: "pb-2",
        base: "max-w-md",
      }}
      isOpen={isOpen}
      radius="lg"
      size="md"
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded-lg">
                  <TrashIcon fill="#DC2626" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Eliminar Ruta de Aprendizaje
                  </h2>
                </div>
              </div>
            </ModalHeader>

            <ModalBody>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  ¿Estás seguro de que quieres eliminar la ruta de aprendizaje{" "}
                  <span className="font-semibold text-gray-900 dark:text-white">
                    "{roadmap?.name}"
                  </span>
                  ?
                </p>

                <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0">
                      <div className="w-2 h-2 bg-red-500 rounded-full mt-2"></div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-red-800 dark:text-red-200 mb-1">
                        Advertencia
                      </h4>
                      <p className="text-sm text-red-700 dark:text-red-300">
                        Esta acción eliminará permanentemente toda la ruta de
                        aprendizaje y{" "}
                        <span className="font-semibold">
                          se perderá todo el progreso
                        </span>{" "}
                        que hayas realizado en esta ruta. Esta acción no se
                        puede deshacer.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ModalBody>

            <ModalFooter className="gap-2">
              <Button
                color="default"
                variant="light"
                onPress={onClose}
                disabled={isLoading}
                className="font-medium"
              >
                Cancelar
              </Button>
              <Button
                color="danger"
                onPress={handleConfirm}
                isLoading={isLoading}
                className="font-medium"
                startContent={!isLoading && <TrashIcon fill="white" />}
              >
                {isLoading ? "Eliminando..." : "Eliminar Ruta"}
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
