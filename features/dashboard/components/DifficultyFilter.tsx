import { useState } from "react";
import { useTranslations } from "next-intl";

import { Roadmap } from "../interfaces/roadmap";

interface DifficultyFilterProps {
  roadmaps: Roadmap[];
  onFilterChange: (filteredRoadmaps: Roadmap[]) => void;
}

export function DifficultyFilter({
  roadmaps,
  onFilterChange,
}: DifficultyFilterProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const t = useTranslations();

  const difficulties = [
    { key: "all", label: t("dashboard.filters.all"), count: roadmaps.length },
    {
      key: "easy",
      label: t("dashboard.filters.easy"),
      count: roadmaps.filter((r) => r.difficulty === "easy").length,
    },
    {
      key: "medium",
      label: t("dashboard.filters.medium"),
      count: roadmaps.filter((r) => r.difficulty === "medium").length,
    },
    {
      key: "hard",
      label: t("dashboard.filters.hard"),
      count: roadmaps.filter((r) => r.difficulty === "hard").length,
    },
  ];

  const handleFilterChange = (difficulty: string) => {
    setSelectedDifficulty(difficulty);
    const filtered =
      difficulty === "all"
        ? roadmaps
        : roadmaps.filter((r) => r.difficulty === difficulty);

    onFilterChange(filtered);
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {difficulties.map((difficulty) => (
        <button
          key={difficulty.key}
          className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
            selectedDifficulty === difficulty.key
              ? "bg-purple-50 border border-primary text-primary shadow-lg transform scale-105"
              : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary hover:text-primary"
          }`}
          onClick={() => handleFilterChange(difficulty.key)}
        >
          {difficulty.label}
          <span
            className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
              selectedDifficulty === difficulty.key
                ? "bg-purple-100"
                : "bg-gray-100 dark:bg-gray-700"
            }`}
          >
            {difficulty.count}
          </span>
        </button>
      ))}
    </div>
  );
}
