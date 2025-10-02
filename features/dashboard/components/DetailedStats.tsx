import { useTranslations } from "next-intl";
import { Roadmap } from "../interfaces/roadmap";

interface DetailedStatsProps {
  roadmaps: Roadmap[];
}

export function DetailedStats({ roadmaps }: DetailedStatsProps) {
  const t = useTranslations();

  const totalWords = roadmaps.reduce((sum, roadmap) => {
    return sum + roadmap.units.filter((unit) => unit.word_info).length;
  }, 0);

  const learnedWords = roadmaps.reduce((sum, roadmap) => {
    return (
      sum +
      roadmap.units.filter(
        (unit) => unit.word_info?.progress_state === "learned",
      ).length
    );
  }, 0);

  const totalExams = roadmaps.reduce((sum, roadmap) => {
    return sum + roadmap.units.filter((unit) => unit.exam_info).length;
  }, 0);

  const completedExams = roadmaps.reduce((sum, roadmap) => {
    return (
      sum + roadmap.units.filter((unit) => unit.exam_info?.is_completed).length
    );
  }, 0);

  const wordsProgress = totalWords > 0 ? (learnedWords / totalWords) * 100 : 0;
  const examsProgress =
    totalExams > 0 ? (completedExams / totalExams) * 100 : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Words Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t("dashboard.stats.vocabulary")}
          </h3>
          <div className="text-2xl">📝</div>
        </div>
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {t("dashboard.stats.wordsLearned")}
            </span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">
              {wordsProgress.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 transition-all duration-500"
              style={{ width: `${wordsProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>
              {learnedWords} {t("settings.dashboard.stats.learned")}
            </span>
            <span>
              {totalWords} {t("dashboard.stats.total")}
            </span>
          </div>
        </div>
      </div>

      {/* Exams Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {t("dashboard.stats.exams")}
          </h3>
          <div className="text-2xl">🎯</div>
        </div>
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {t("dashboard.stats.examsCompleted")}
            </span>
            <span className="text-sm font-bold text-gray-900 dark:text-white">
              {examsProgress.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500"
              style={{ width: `${examsProgress}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>
              {completedExams} {t("dashboard.stats.completed")}
            </span>
            <span>
              {totalExams} {t("dashboard.stats.total")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
