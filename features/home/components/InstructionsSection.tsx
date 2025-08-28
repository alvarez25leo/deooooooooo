import * as React from "react";
import InstructionsFeed from "@/features/home/components/InstructionsFeed";
import HeadlineRise from "@/components/animations/HeadlineRise";

export default function InstructionsSection() {

    return (
        <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-10 mx-auto max-w-6xl my-30 md:my-40 wrap">
            <div className="text-5xl flex-1">
                <HeadlineRise from="left">
                    <span className="font-bold">Aprende en 3 pasos simples,</span>
                    <span className="font-extralight">sin apps nuevas ni complicaciones.</span>
                </HeadlineRise>
            </div>
            <div className="flex flex-1 flex-col md:flex-row gap-5 md:gap-20 mx-auto">
                <InstructionsFeed />
            </div>
        </section>
    );
}