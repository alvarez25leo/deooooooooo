"use client";
import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { Form } from "formik";
import { Button } from "@heroui/button";
import { AuthStep } from "@/features/auth/enums/authStep";

interface SignInFormProps {
  onRegister?: () => void;
  onForgotPassword?: () => void;
  onSignIn?: () => void;
  onChangeStep?: (step: AuthStep) => void;
}


export default function SignInForm ({ onRegister, onForgotPassword, onSignIn, onChangeStep }: SignInFormProps) {

    return (
        <section className="flex flex-col gap-6 w-full">
            <TitleSection
                title="Iniciar sesión"
                description="Recibe beneficios por las millas recorridas."
            />
            <form className="flex flex-col gap-4">
                <CustomInputForm
                    type="email"
                    name="email"
                    placeholder="Correo electrónico"
                    isError={true}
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
                    className="w-full font-semibold bg-dark text-white mt-4"
                    type="button"
                    onPress={onSignIn}
                    >
                        Ingresar
                    </Button>
                </div>
  
            </form>
            <div className="text-[#0C0E3E]">
                <p>¿No tienes una cuenta? <a href="#" onClick={() => onChangeStep?.(AuthStep.SignUp)} className="text-primary">Regístrate</a></p>
                <p>¿Has olvidado tu contraseña? <a href="#" onClick={() => onChangeStep?.(AuthStep.ForgotPassword)} className="text-primary">Recuperar tu contraseña</a></p>
            </div>
        </section>
    );
}