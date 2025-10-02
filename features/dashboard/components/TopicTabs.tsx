"use client";

import { Tabs, Tab } from "@heroui/tabs";
import { Chip } from "@heroui/chip";
import { Button } from "@heroui/button";
import { UserTopic } from "../interfaces/topic";

interface TopicTabsProps {
  topics: UserTopic[];
  selectedTopicId: number;
  onTopicChange: (topicId: number) => void;
  onAddTopicClick: () => void;
}

export function TopicTabs({
  topics,
  selectedTopicId,
  onTopicChange,
  onAddTopicClick,
}: TopicTabsProps) {
  return (
    <div className="w-full mb-8">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <Tabs
            aria-label="Temas de aprendizaje"
            selectedKey={selectedTopicId.toString()}
            onSelectionChange={(key) => onTopicChange(Number(key))}
            variant="underlined"
            classNames={{
              tabList:
                "gap-6 w-full relative rounded-none p-0 border-b border-divider",
              cursor: "w-full bg-primary",
              tab: "max-w-fit px-4 h-12",
              tabContent:
                "group-data-[selected=true]:text-primary font-semibold",
            }}
          >
            {topics.map((topic) => (
              <Tab
                key={topic.topic_id}
                title={
                  <div className="flex items-center space-x-2">
                    <span>{topic.topic_name.trim()}</span>
                    {selectedTopicId === topic.topic_id && (
                      <Chip
                        size="sm"
                        variant="flat"
                        className="ml-2 bg-primary/10 text-primary border-primary/20"
                      >
                        Activo
                      </Chip>
                    )}
                  </div>
                }
              />
            ))}
          </Tabs>
        </div>
        <Button
          isIconOnly
          variant="flat"
          size="md"
          onClick={onAddTopicClick}
          className="min-w-10 h-10 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
          aria-label="Agregar nuevo tópico"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </Button>
      </div>
    </div>
  );
}
