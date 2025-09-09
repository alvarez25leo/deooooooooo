"use client";
import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { Form } from "formik";
import { Button } from "@heroui/button";

export default function SignInForm () {

    return (
        <section className="flex flex-col gap-10 w-full">
            <TitleSection
                title="Iniciar sesión"
                description="Recibe beneficios por las millas recorridas."
            />
            <form className="flex flex-col gap-4">
                <CustomInputForm
                    type="email"
                    name="email"
                    placeholder="Correo electrónico"
                />
                <CustomInputForm
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                />
                <div className="w-full">
                    <Button
                    color="primary"
                    radius="full"
                    className="w-full font-semibold bg-dark text-white mt-6"
                    type="button"
                    >
                    Ingresar
                    </Button>
                </div>
  
            </form>
            <div className="text-[#0C0E3E]">
                <p>¿No tienes una cuenta? <a href="/" className="text-primary">Regístrate</a></p>
                <p>¿Has olvidado tu contraseña? <a href="/" className="text-primary">Recuperar tu contraseña</a></p>
            </div>
        </section>
    );
}