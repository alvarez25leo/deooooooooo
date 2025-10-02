"use client";

import { useState, useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { Chip } from "@heroui/chip";
import { Spinner } from "@heroui/spinner";
import { Topic, UserTopic } from "../interfaces/topic";
import { getAllTopics, subscribeToTopic } from "../services/roadmaps";
import { CookiesClient } from "@/infrastructure/cookies/cookies.client";
import { CookiesKey } from "@/infrastructure/cookies/cookie-keys";
import { getTopics } from "@/features/auth/services/get-topics";

// Datos mock para imágenes y usuarios (temporales hasta que se conecte con el endpoint)
const TOPIC_MOCK_DATA: Record<
  string,
  { image_url: string; user_count: number; description: string }
> = {
  React: {
    image_url:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=400&fit=crop",
    user_count: 15234,
    description:
      "Domina la biblioteca más popular de JavaScript para construir interfaces de usuario modernas, interactivas y escalables. Aprende a crear componentes reutilizables, gestionar estados complejos con hooks y context, implementar rutas con React Router, y desarrollar aplicaciones web de alto rendimiento que encantarán a tus usuarios. Conviértete en un desarrollador React profesional.",
  },
  Python: {
    image_url:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=400&fit=crop",
    user_count: 28451,
    description:
      "Descubre el lenguaje de programación más versátil y demandado del mundo tecnológico. Desde desarrollo web con Django y Flask, hasta análisis de datos con Pandas, inteligencia artificial con TensorFlow, automatización de tareas y scripting avanzado. Python te abre las puertas a infinitas posibilidades en el mundo tech y es perfecto para principiantes y expertos por igual.",
  },
  JavaScript: {
    image_url:
      "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=400&fit=crop",
    user_count: 32890,
    description:
      "Conviértete en un experto del lenguaje que domina la web y el desarrollo moderno. Aprende a crear experiencias interactivas increíbles, manipular el DOM de forma eficiente, trabajar con APIs RESTful y GraphQL, dominar ES6+ y las últimas características del lenguaje, y construir aplicaciones dinámicas tanto en el frontend como en el backend con Node.js.",
  },
  "Machine Learning": {
    image_url:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=400&fit=crop",
    user_count: 12567,
    description:
      "Adéntrate en el fascinante mundo de la inteligencia artificial y el aprendizaje automático. Aprende a entrenar modelos predictivos con algoritmos avanzados, reconocer patrones ocultos en grandes volúmenes de datos, implementar redes neuronales profundas, y crear sistemas inteligentes que aprenden automáticamente para resolver problemas complejos del mundo real y transformar industrias.",
  },
  "Node.js": {
    image_url:
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=400&h=400&fit=crop",
    user_count: 9823,
    description:
      "Construye aplicaciones de servidor potentes, rápidas y escalables usando JavaScript en el backend. Domina el entorno de ejecución que revolucionó el desarrollo web, aprende sobre APIs RESTful, microservicios, WebSockets en tiempo real, bases de datos NoSQL como MongoDB, y arquitecturas de alto rendimiento capaces de manejar millones de usuarios concurrentes.",
  },
  TypeScript: {
    image_url:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=400&fit=crop",
    user_count: 11456,
    description:
      "Lleva tu código JavaScript al siguiente nivel profesional con tipado estático y características avanzadas. Escribe aplicaciones más robustas y seguras, detecta errores en tiempo de desarrollo antes de ejecutar, mejora la mantenibilidad y escalabilidad de tus proyectos, y trabaja con las herramientas más modernas del desarrollo web que utilizan las empresas líderes en tecnología.",
  },
  "Data Science": {
    image_url:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop",
    user_count: 18902,
    description:
      "Transforma datos crudos en decisiones estratégicas e inteligentes que generan valor. Aprende a analizar información compleja con herramientas estadísticas avanzadas, crear visualizaciones impactantes que cuentan historias, extraer insights valiosos con técnicas de minería de datos, y aplicar ciencia de datos para impulsar el crecimiento de negocios y resolver desafíos del mundo actual.",
  },
  DevOps: {
    image_url:
      "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400&h=400&fit=crop",
    user_count: 7654,
    description:
      "Domina la cultura y prácticas que unen desarrollo y operaciones en un flujo continuo. Aprende CI/CD con Jenkins y GitHub Actions, automatización de infraestructura con Terraform y Ansible, contenedores con Docker, orquestación con Kubernetes, monitoreo con Prometheus, y todas las mejores prácticas para deployar aplicaciones de forma rápida, segura y confiable.",
  },
  Cybersecurity: {
    image_url:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=400&fit=crop",
    user_count: 6789,
    description:
      "Protege el mundo digital del futuro y conviértete en un guardián de la información. Aprende a identificar vulnerabilidades en sistemas y aplicaciones, implementar medidas de seguridad efectivas y capas de protección, realizar análisis de amenazas y pentesting ético, y defender infraestructuras críticas contra ciberataques sofisticados. La seguridad informática es el nuevo superpoder del siglo XXI.",
  },
  "Tecnología e Inteligencia Artificial": {
    image_url:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=400&fit=crop",
    user_count: 24892,
    description:
      "Sumérgete en el futuro de la tecnología y la IA. Descubre cómo la inteligencia artificial está transformando industrias enteras, aprende sobre redes neuronales, procesamiento de lenguaje natural, visión por computadora y las últimas innovaciones tecnológicas que están revolucionando la forma en que vivimos, trabajamos y nos relacionamos con el mundo digital.",
  },
  Default: {
    image_url:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=400&fit=crop",
    user_count: 5432,
    description:
      "Explora este fascinante tema y expande tus conocimientos en el mundo de la tecnología. Descubre nuevas herramientas, frameworks y librerías modernas, aprende técnicas y metodologías innovadoras que utilizan los profesionales de élite, y desarrolla las habilidades que te ayudarán a crecer como desarrollador profesional y alcanzar todas tus metas en el competitivo mundo del desarrollo de software.",
  },
};

interface AddTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
  userTopics: UserTopic[];
  onTopicAdded: (topic: UserTopic) => void;
  onTopicRemoved: (topicId: number) => void;
}

export function AddTopicModal({
  isOpen,
  onClose,
  userTopics,
  onTopicAdded,
  onTopicRemoved,
}: AddTopicModalProps) {
  const [allTopics, setAllTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subscribing, setSubscribing] = useState<number | null>(null);
  const [confirmRemoveModal, setConfirmRemoveModal] = useState<{
    isOpen: boolean;
    topic: Topic | null;
  }>({ isOpen: false, topic: null });

  useEffect(() => {
    if (isOpen) {
      fetchAllTopics();
    }
  }, [isOpen]);

  const fetchAllTopics = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = CookiesClient.get(CookiesKey.AccessToken);

      if (!token) {
        setError("No se encontró el token de acceso");
        return;
      }

      console.log("🔍 AddTopicModal: Llamando a getAllTopics...");
      const topics = await getTopics(null);
      console.log("✅ AddTopicModal: Topics recibidos:", topics);

      // Enriquecer los tópicos con datos mock
      const enrichedTopics = (topics as Topic[]).map((topic) => {
        const mockData =
          TOPIC_MOCK_DATA[topic.name] || TOPIC_MOCK_DATA["Default"];
        return {
          ...topic,
          description: topic.description || mockData.description,
          image_url: topic.image_url || mockData.image_url,
          user_count: topic.user_count || mockData.user_count,
        };
      });

      setAllTopics(enrichedTopics);
    } catch (err: any) {
      console.error("❌ Error fetching topics:", err);
      console.error("Error details:", {
        message: err?.message,
        status: err?.status,
        data: err?.data,
      });
      setError(
        err?.message ||
          err?.data?.detail ||
          "Error al cargar los tópicos disponibles",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (topic: Topic) => {
    try {
      setSubscribing(topic.topic_id);
      const token = CookiesClient.get(CookiesKey.AccessToken);

      if (!token) {
        setError("No se encontró el token de acceso");
        return;
      }

      const response = await subscribeToTopic(token, topic.topic_id);

      if (response.success) {
        // Agregar el nuevo tópico a la lista del usuario
        const newUserTopic: UserTopic = {
          topic_id: topic.topic_id,
          topic_name: topic.name,
        };
        onTopicAdded(newUserTopic);
      } else {
        setError(response.error || "Error al suscribirse al tópico");
      }
    } catch (err) {
      console.error("Error subscribing to topic:", err);
      setError("Error al suscribirse al tópico");
    } finally {
      setSubscribing(null);
    }
  };

  const handleRemoveClick = (topic: Topic) => {
    setConfirmRemoveModal({ isOpen: true, topic });
  };

  const handleConfirmRemove = async () => {
    if (!confirmRemoveModal.topic) return;

    try {
      setSubscribing(confirmRemoveModal.topic.topic_id);

      // TODO: Cuando el endpoint esté disponible, llamar a la API
      // const token = CookiesClient.get(CookiesKey.AccessToken);
      // await unsubscribeFromTopic(token, confirmRemoveModal.topic.topic_id);

      // Por ahora solo removemos del estado
      onTopicRemoved(confirmRemoveModal.topic.topic_id);

      setConfirmRemoveModal({ isOpen: false, topic: null });
    } catch (err) {
      console.error("Error removing topic:", err);
      setError("Error al remover el tópico");
    } finally {
      setSubscribing(null);
    }
  };

  const isTopicSubscribed = (topicId: number) => {
    return userTopics.some((ut) => ut.topic_id === topicId);
  };

  // Mostrar TODOS los tópicos, ordenados: primero los suscritos, luego los disponibles
  const displayTopics = allTopics.sort((a, b) => {
    const aSubscribed = isTopicSubscribed(a.topic_id);
    const bSubscribed = isTopicSubscribed(b.topic_id);

    // Si A está suscrito y B no, A va primero (return -1)
    if (aSubscribed && !bSubscribed) return -1;
    // Si B está suscrito y A no, B va primero (return 1)
    if (!aSubscribed && bSubscribed) return 1;
    // Si ambos están en el mismo estado, mantener orden original
    return 0;
  });

  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="5xl"
        scrollBehavior="inside"
        classNames={{
          base: "bg-white dark:bg-gray-800",
          header: "border-b border-gray-200 dark:border-gray-700",
          body: "py-6",
          footer: "border-t border-gray-200 dark:border-gray-700",
        }}
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              Gestionar Tópicos
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-normal">
              Agrega nuevos tópicos o remueve los que ya no necesites de tu
              lista de aprendizaje
            </p>
          </ModalHeader>
          <ModalBody>
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Spinner size="lg" className="text-primary" />
              </div>
            ) : error ? (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
                <p className="text-red-600 dark:text-red-400">{error}</p>
                <Button
                  color="danger"
                  variant="flat"
                  size="sm"
                  className="mt-3"
                  onClick={fetchAllTopics}
                >
                  Reintentar
                </Button>
              </div>
            ) : displayTopics.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No hay tópicos disponibles
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Por favor, contacta al administrador
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayTopics.map((topic) => {
                  const isSubscribed = isTopicSubscribed(topic.topic_id);
                  return (
                    <div
                      key={topic.topic_id}
                      className={`group flex flex-col overflow-hidden rounded-xl border ${
                        isSubscribed
                          ? "border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-700/50 opacity-75"
                          : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-primary hover:shadow-lg hover:shadow-primary/10"
                      } transition-all duration-300`}
                    >
                      {/* Imagen más pequeña */}
                      <div
                        className={`relative h-40 overflow-hidden ${
                          isSubscribed
                            ? "bg-gray-300 dark:bg-gray-600"
                            : "bg-gradient-to-br from-primary/20 to-brand/20"
                        }`}
                      >
                        <img
                          src={topic.image_url}
                          alt={topic.name}
                          className={`w-full h-full object-cover transition-transform duration-300 ${
                            isSubscribed
                              ? "grayscale opacity-50"
                              : "group-hover:scale-105"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent" />

                        {/* Badge de usuarios */}
                        <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-md">
                          <svg
                            className="w-3.5 h-3.5 text-primary"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                          </svg>
                          <span className="text-xs font-semibold text-gray-900 dark:text-white">
                            {(
                              topic.users_joined ||
                              topic.user_count ||
                              0
                            ).toLocaleString()}
                          </span>
                        </div>
                      </div>

                      {/* Contenido */}
                      <div className="flex flex-col flex-1 p-4">
                        {/* Título */}
                        <h4 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                          {topic.name}
                        </h4>

                        {/* Descripción visible de 3-4 líneas */}
                        <p className="text-base text-gray-600 dark:text-gray-400 mb-4 flex-1 leading-relaxed line-clamp-4">
                          {topic.description ||
                            "Explora este fascinante tema y expande tus conocimientos en tecnología"}
                        </p>

                        {/* Botón de acción */}
                        <Button
                          variant="flat"
                          size="sm"
                          className={`w-full font-semibold transition-colors ${
                            isSubscribed
                              ? "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 border border-red-200 dark:border-red-800"
                              : "bg-primary/10 text-primary hover:bg-primary/20"
                          }`}
                          onClick={() =>
                            isSubscribed
                              ? handleRemoveClick(topic)
                              : handleSubscribe(topic)
                          }
                          isLoading={subscribing === topic.topic_id}
                          disabled={subscribing !== null}
                        >
                          {subscribing === topic.topic_id ? (
                            <span className="flex items-center justify-center gap-2">
                              <Spinner
                                size="sm"
                                className={
                                  isSubscribed ? "text-red-600" : "text-primary"
                                }
                              />
                              <span>
                                {isSubscribed
                                  ? "Removiendo..."
                                  : "Agregando..."}
                              </span>
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-2">
                              {isSubscribed ? (
                                <>
                                  <svg
                                    className="w-4 h-4"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2.5}
                                      d="M6 18L18 6M6 6l12 12"
                                    />
                                  </svg>
                                  <span>Remover tópico</span>
                                </>
                              ) : (
                                <>
                                  <svg
                                    className="w-4 h-4"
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
                                  <span>Agregar tópico</span>
                                </>
                              )}
                            </span>
                          )}
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button color="default" variant="light" onPress={onClose}>
              Cerrar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Modal de confirmación para remover tópico */}
      <Modal
        isOpen={confirmRemoveModal.isOpen}
        onClose={() => setConfirmRemoveModal({ isOpen: false, topic: null })}
        size="md"
        classNames={{
          base: "bg-white dark:bg-gray-800",
          header: "border-b border-gray-200 dark:border-gray-700",
          body: "py-6",
          footer: "border-t border-gray-200 dark:border-gray-700",
        }}
      >
        <ModalContent>
          <ModalHeader className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-red-100 dark:bg-red-900/20">
                <svg
                  className="w-6 h-6 text-red-600 dark:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                Confirmar eliminación
              </h3>
            </div>
          </ModalHeader>
          <ModalBody>
            <div className="space-y-3">
              <p className="text-gray-700 dark:text-gray-300">
                ¿Estás seguro de que deseas remover el tópico{" "}
                <span className="font-bold text-gray-900 dark:text-white">
                  {confirmRemoveModal.topic?.name}
                </span>{" "}
                de tu lista?
              </p>
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <div className="flex gap-3">
                  <svg
                    className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div>
                    <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-1">
                      ⚠️ Advertencia importante
                    </p>
                    <p className="text-sm text-amber-700 dark:text-amber-400">
                      Al remover este tópico, se eliminará todo tu progreso
                      asociado, incluyendo roadmaps completados, unidades en
                      progreso y estadísticas. Esta acción no se puede deshacer.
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
              onPress={() =>
                setConfirmRemoveModal({ isOpen: false, topic: null })
              }
            >
              Cancelar
            </Button>
            <Button
              className="bg-red-600 text-white hover:bg-red-700 font-semibold"
              onPress={handleConfirmRemove}
              isLoading={subscribing !== null}
            >
              Sí, remover tópico
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
