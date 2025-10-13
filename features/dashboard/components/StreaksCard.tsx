import { useTranslations } from "next-intl";
import { Roadmap } from "../interfaces/roadmap";

interface StreaksCardProps {
  roadmaps: Roadmap[];
}

export function StreaksCard({ roadmaps }: StreaksCardProps) {
  const t = useTranslations("dashboard.streaksCard");
  // Calculate streaks based on roadmaps data using available properties
  const totalUnits = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.total_units,
    0,
  );
  const completedUnits = roadmaps.reduce(
    (sum, roadmap) => sum + roadmap.completed_units,
    0,
  );

  // Calculate words learned from units (assuming each unit has one word)
  const totalWords = totalUnits;
  const learnedWords = completedUnits;

  // Calculate exams from units that have exam_info
  const totalExams = roadmaps.reduce(
    (sum, roadmap) =>
      sum + roadmap.units.filter((unit) => unit.exam_info !== null).length,
    0,
  );
  const completedExams = roadmaps.reduce(
    (sum, roadmap) =>
      sum +
      roadmap.units.filter((unit) => unit.exam_info?.is_completed === true)
        .length,
    0,
  );

  // Mock streak data - in a real app, this would come from user activity data
  const currentStreak = Math.min(Math.floor(learnedWords / 10), 30); // Max 30 days
  const longestStreak = Math.min(Math.floor(totalWords / 20), 45); // Max 45 days
  const weeklyGoal = 50; // words per week
  const weeklyProgress = Math.min(learnedWords % weeklyGoal, weeklyGoal);
  const weeklyProgressPercent =
    weeklyGoal > 0 ? (weeklyProgress / weeklyGoal) * 100 : 0;

  // Ensure all values are valid numbers (not NaN)
  const safeCurrentStreak = isNaN(currentStreak) ? 0 : currentStreak;
  const safeLongestStreak = isNaN(longestStreak) ? 0 : longestStreak;
  const safeWeeklyProgress = isNaN(weeklyProgress) ? 0 : weeklyProgress;
  const safeWeeklyProgressPercent = isNaN(weeklyProgressPercent)
    ? 0
    : weeklyProgressPercent;

  return (
    <div className="bg-gradient-to-r from-orange-50 via-red-50 to-pink-50 dark:from-orange-900/20 dark:via-red-900/20 dark:to-pink-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white text-xl">🔥</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
              {t("title")}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t("subtitle")}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-gray-900 dark:text-white">
            {safeCurrentStreak}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">
            {t("consecutiveDays")}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Current Streak - Large */}
        <div className="md:col-span-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-4 border border-white/50 dark:border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-base font-semibold text-gray-900 dark:text-white">
              {t("currentStreak")}
            </h4>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-gradient-to-r from-orange-400 to-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-600 dark:text-gray-400">
                {t("active")}
              </span>
            </div>
          </div>

          <div className="flex items-end space-x-3">
            <div className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              {safeCurrentStreak}
            </div>
            <div className="flex-1">
              <div className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                {t("progressToNextMilestone")}
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-1000"
                  style={{
                    width: `${Math.min((safeCurrentStreak / 7) * 100, 100)}%`,
                  }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
                <span>
                  {t("day")} {safeCurrentStreak}
                </span>
                <span>
                  {t("goal")}: 7 {t("days")}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Best Streak */}
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-4 border border-white/50 dark:border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-base font-semibold text-gray-900 dark:text-white">
              {t("bestStreak")}
            </h4>
            <div className="text-lg">🏆</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent mb-1">
              {safeLongestStreak}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {t("recordDays")}
            </div>
            <div className="mt-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 transition-all duration-1000"
                style={{
                  width: `${Math.min((safeLongestStreak / 30) * 100, 100)}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Goal Section */}
      <div className="mt-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl p-4 border border-white/50 dark:border-gray-700/50">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-base font-semibold text-gray-900 dark:text-white">
            {t("weeklyGoal")}
          </h4>
          <div className="text-lg">📅</div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
                {t("wordsLearnedThisWeek")}
              </span>
              <span className="text-xs font-bold text-gray-900 dark:text-white">
                {safeWeeklyProgressPercent.toFixed(0)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-primary bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000"
                style={{ width: `${safeWeeklyProgressPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
              <span>
                {safeWeeklyProgress} {t("words")}
              </span>
              <span>
                {weeklyGoal} {t("objective")}
              </span>
            </div>
          </div>

          <div className="text-center">
            <div className="text-xl font-bold bg-primary bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              {safeWeeklyProgress}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400">
              {t("of")} {weeklyGoal}
            </div>
          </div>
        </div>
      </div>

      {/* Motivational Message */}
      <div className="mt-4 bg-gradient-to-r from-orange-100 to-red-100 dark:from-orange-900/30 dark:to-red-900/30 rounded-xl p-3 border border-orange-200 dark:border-orange-800">
        <div className="flex items-center space-x-2">
          <div className="text-lg">
            {safeCurrentStreak >= 7
              ? "🔥"
              : safeCurrentStreak >= 3
                ? "💪"
                : "🌟"}
          </div>
          <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
            {safeCurrentStreak >= 7
              ? t("motivationalMessages.excellent")
              : safeCurrentStreak >= 3
                ? t("motivationalMessages.good")
                : t("motivationalMessages.start")}
          </p>
        </div>
      </div>
    </div>
  );
}
