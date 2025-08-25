import * as React from "react";
import FormRegister from "@/features/auth/components/FormRegister";

export default function RegisterSection() {

    return (
        <section className="w-full flex flex-col md:flex-row gap-10 md:gap-15 mx-auto max-w-6xl my-30 md:my-15">
            <div className="text-white flex flex-1 flex-col gap-2">
                <div className="text-5xl">
                    <span className="font-bold">Tu aprendizaje,</span>
                    <span className="font-extralight">a tu manera</span>
                </div>
                <p>Queremos conocerte un poco para que Vocaria se adapte a ti.</p>
                <p>Elige cómo quieres que te hable, qué temas prefieres y la dificultad que más te convenga.</p>
            </div>
            <div className="flex flex-1 flex-col md:flex-row gap-5 md:gap-20">
                <div className="w-full rounded-2xl p-6 md:p-8 ring-1 ring-white/30 shadow-2xl shadow-black/40 bg-white/30">
                    <FormRegister origin="footer"/>
                </div>
            </div>
        </section>
    );
}