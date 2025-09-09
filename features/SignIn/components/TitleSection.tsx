"use client";
import React from "react";

interface TitleSectionProps {
  title: string;
  description: string;
}

export default function TitleSection({ title, description }: TitleSectionProps) {
  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-base md:text-xl text-customgray">{description}</p>
    </div>
  );
}
