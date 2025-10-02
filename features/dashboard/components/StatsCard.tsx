import { useTranslations } from "next-intl";
import { Roadmap } from "../interfaces/roadmap";

interface StatsCardProps {
  roadmaps: Roadmap[];
}

export function StatsCard({ roadmaps }: StatsCardProps) {
  const t = useTranslations("dashboard.statsCard");
  const totalRoadmaps = roadmaps.length;
  const totalUnits = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.total_units,
    0,
  );
  const completedUnits = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.completed_units,
    0,
  );
  const overallProgress =
    totalUnits > 0 ? (completedUnits / totalUnits) * 100 : 0;

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-500";
    if (percentage >= 50) return "text-yellow-500";
    if (percentage >= 20) return "text-orange-500";

    return "text-red-500";
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-purple-600/10 dark:from-primary/20 dark:to-purple-600/20 rounded-xl p-6 border border-primary/20 dark:border-primary/30">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
        {t("overallProgress")}
      </h2>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">{totalRoadmaps}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {t("roadmaps")}
          </div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-purple-600">{totalUnits}</div>
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {t("totalUnits")}
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {t("generalProgress")}
          </span>
          <span
            className={`text-sm font-bold ${getProgressColor(overallProgress)}`}
          >
            {overallProgress.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
          <div
            className="h-3 rounded-full bg-gradient-to-r from-primary to-purple-600 transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>
            {completedUnits} {t("completed")}
          </span>
          <span>
            {totalUnits} {t("total")}
          </span>
        </div>
      </div>
    </div>
  );
}
