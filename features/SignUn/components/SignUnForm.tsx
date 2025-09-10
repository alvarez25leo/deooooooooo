"use client";
import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { Form } from "formik";
import { Button } from "@heroui/button";
import ArrowRightIcon from "@/common/icons/arrows/ArrowRightIcon";
import PhoneInputForm from "@/components/inputs/PhoneInputForm";

export default function SignInForm () {

    return (
        <section className="flex flex-col gap-6 w-full">
            <TitleSection
                title="Identificación"
                description="Primero, cuéntanos quién eres"
            />
            <form className="flex flex-col gap-4">
                <CustomInputForm
                    type="email"
                    name="email"
                    placeholder="Nombre Completo"
                />
                <CustomInputForm
                    type="email"
                    name="email"
                    placeholder="Correo electrónico"
                />
                <PhoneInputForm
                    value=""
                    onChange={(e) => {console}}
                />
                <div className="w-full">
                    <Button
                    color="primary"
                    radius="full"
                    className="w-full font-semibold bg-dark text-white mt-4"
                    type="button"
                    >
                    <span>Continuar</span>
                    <ArrowRightIcon fill="currentColor"/>
                    </Button>
                </div>
  
            </form>
        </section>
    );
}