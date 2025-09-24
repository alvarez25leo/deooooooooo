import * as React from "react";
import FormRegister from "./FormRegister";
import HeadlineRise from "@/components/animations/HeadlineRise";


export default function RegisterSection() {

    return (
        <section className="w-full flex flex-col items-center md:flex-row gap-10 md:gap-15 mx-auto max-w-6xl my-30 md:my-15">
            <div className="text-white flex flex-1 flex-col gap-2">
                <div className="text-5xl">
                    <HeadlineRise from="left">
                        <span className="font-bold">Tu aprendizaje,</span>
                        <span className="font-extralight">a tu manera</span>
                    </HeadlineRise>
                </div>
                <HeadlineRise from="left">
                    <p className="mt-8">Queremos conocerte un poco para que Vocaria se adapte a ti.</p>
                    <p className="mt-2">Elige cómo quieres que te hable, qué temas prefieres y la dificultad que más te convenga.</p>
                </HeadlineRise>
            </div>
            <div className="w-full flex flex-1 flex-col md:flex-row gap-5 md:gap-20">
                <div className="w-full rounded-2xl p-6 md:p-8 shadow-2xl shadow-[0px_-31px_126.4px_-6px_#FD88FF4D] bg-dark/80">
                    <FormRegister origin="footer"/>
                </div>
            </div>
        </section>
    );
}