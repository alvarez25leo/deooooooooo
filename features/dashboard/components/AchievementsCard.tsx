import { Roadmap } from "../interfaces/roadmap";

interface AchievementsCardProps {
  roadmaps: Roadmap[];
}

export function AchievementsCard({ roadmaps }: AchievementsCardProps) {
  // Calculate achievements based on roadmaps data
  const totalWords = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.units.length,
    0,
  );
  const learnedWords = roadmaps.reduce(
    (sum, roadmap) =>
      sum +
      roadmap.units.filter(
        (unit) => unit.word_info?.progress_state === "learned",
      ).length,
    0,
  );
  const totalExams = roadmaps.reduce(
    (sum, roadmap) =>
      sum + roadmap.units.filter((unit) => unit.exam_id !== null).length,
    0,
  );
  const completedExams = roadmaps.reduce(
    (sum, roadmap) =>
      sum +
      roadmap.units.filter((unit) => unit.exam_info?.is_completed === true)
        .length,
    0,
  );
  const totalRoadmaps = roadmaps.length;

  // Define achievements
  const achievements = [
    {
      id: "first_words",
      title: "Primeras Palabras",
      description: "Aprende tus primeras 10 palabras",
      icon: "🌱",
      unlocked: learnedWords >= 10,
      progress: Math.min(learnedWords, 10),
      max: 10,
      color: "from-green-400 to-emerald-500",
    },
    {
      id: "word_master",
      title: "Maestro del Vocabulario",
      description: "Aprende 100 palabras",
      icon: "📚",
      unlocked: learnedWords >= 100,
      progress: Math.min(learnedWords, 100),
      max: 100,
      color: "from-blue-400 to-cyan-500",
    },
    {
      id: "exam_champion",
      title: "Campeón de Exámenes",
      description: "Completa 5 exámenes",
      icon: "🏆",
      unlocked: completedExams >= 5,
      progress: Math.min(completedExams, 5),
      max: 5,
      color: "from-yellow-400 to-orange-500",
    },
    {
      id: "roadmap_explorer",
      title: "Explorador de Rutas",
      description: "Suscríbete a 3 roadmaps",
      icon: "🗺️",
      unlocked: totalRoadmaps >= 3,
      progress: Math.min(totalRoadmaps, 3),
      max: 3,
      color: "from-purple-400 to-pink-500",
    },
    {
      id: "dedication",
      title: "Dedicación",
      description: "Aprende 500 palabras",
      icon: "💎",
      unlocked: learnedWords >= 500,
      progress: Math.min(learnedWords, 500),
      max: 500,
      color: "from-indigo-400 to-purple-500",
    },
    {
      id: "perfectionist",
      title: "Perfeccionista",
      description: "Completa 20 exámenes",
      icon: "⭐",
      unlocked: completedExams >= 20,
      progress: Math.min(completedExams, 20),
      max: 20,
      color: "from-pink-400 to-rose-500",
    },
  ];

  const unlockedAchievements = achievements.filter((a) => a.unlocked);
  const totalAchievements = achievements.length;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Logros
        </h3>
        <div className="text-2xl">🏅</div>
      </div>

      {/* Achievement Progress */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Progreso General
          </span>
          <span className="text-sm font-bold text-gray-900 dark:text-white">
            {unlockedAchievements.length}/{totalAchievements}
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 transition-all duration-500"
            style={{
              width: `${(unlockedAchievements.length / totalAchievements) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Recent Achievements */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
          Logros Recientes
        </h4>

        {unlockedAchievements.length > 0 ? (
          <div className="space-y-2">
            {unlockedAchievements.slice(-3).map((achievement) => (
              <div
                key={achievement.id}
                className="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div
                  className={`w-8 h-8 bg-primary bg-gradient-to-r ${achievement.color} rounded-full flex items-center justify-center`}
                >
                  <span className="text-white text-sm">{achievement.icon}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {achievement.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {achievement.description}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-gray-900 dark:text-white">
                    {achievement.progress}/{achievement.max}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="text-gray-400 dark:text-gray-500 text-2xl mb-2">
              🎯
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ¡Comienza tu viaje de aprendizaje para desbloquear logros!
            </p>
          </div>
        )}

        {/* Next Achievement Preview */}
        {unlockedAchievements.length < totalAchievements && (
          <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-blue-600 dark:text-blue-400 text-sm">
                🎯
              </span>
              <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                Próximo Logro
              </span>
            </div>
            {(() => {
              const nextAchievement = achievements.find((a) => !a.unlocked);
              return nextAchievement ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-100">
                      {nextAchievement.title}
                    </p>
                    <p className="text-xs text-blue-700 dark:text-blue-300">
                      {nextAchievement.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-blue-900 dark:text-blue-100">
                      {nextAchievement.progress}/{nextAchievement.max}
                    </p>
                    <div className="w-16 bg-blue-200 dark:bg-blue-800 rounded-full h-1 mt-1">
                      <div
                        className="h-1 rounded-full bg-blue-500"
                        style={{
                          width: `${(nextAchievement.progress / nextAchievement.max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
