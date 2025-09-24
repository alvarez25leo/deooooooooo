"use client";
import React, { useState } from "react";
import ArrowDownIcon from "@/common/icons/arrows/ArrowDownIcon";
import ArrowUpIcon from "@/common/icons/arrows/ArrowUpIcon";

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function AccordionComponent({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full">
      {items.map((item, idx) => (
        <div
          key={item.id}
          className={`w-full bg-white/60 backdrop-blur-xl bg-white/40 shadow-black/5 px-4 py-2 rounded-large ${idx > 0 ? "mt-5" : ""}`}
          style={openId === item.id ? {boxShadow: "0 8px 32px 0 rgba(253, 136, 255, 0.25)"} : undefined}
        >
          <button
            type="button"
            className="w-full flex items-center justify-between py-4 px-2 focus:outline-none"
            onClick={() => handleToggle(item.id)}
          >
            <span className="font-bold text-lg text-left">{item.title}</span>
            <span className="transition-transform duration-200 ml-2 text-primary">
              {openId === item.id ? (
                <div className="bg-primary text-white p-1.5 rounded-full">
                  <ArrowUpIcon fill="#1B1F27"/>
                </div>

              ) : (
                <div className="bg-primary text-white p-1.5 rounded-full">
                  <ArrowDownIcon fill="#1B1F27"/>
                </div>
              )}
            </span>
          </button>
          {openId === item.id && (
            <div className="px-2 pb-4 text-base text-[#555555] animate-fade-in">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}