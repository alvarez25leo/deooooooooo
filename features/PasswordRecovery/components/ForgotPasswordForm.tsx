import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { Form } from "formik";
import { Button } from "@heroui/button";
import { AuthStep } from "@/features/auth/enums/authStep";
    
interface ForgotPasswordFormProps {
    onChangeStep?: (step: AuthStep) => void;
}

export default function ForgotPasswordForm ({ onChangeStep }: ForgotPasswordFormProps) {

    return (
        <section className="flex flex-col gap-6 w-full">
            <TitleSection
                title="Recuperar contraseña"
                description="Ingresa tu correo electrónico para restablecer tu acceso de forma segura."
            />
            <form className="flex flex-col gap-4">
                <CustomInputForm
                    type="email"
                    name="email"
                    placeholder="Ingresa tu email"
                />
                <div className="w-full">
                    <Button
                    color="primary"
                    radius="full"
                    className="w-full font-semibold bg-dark text-white mt-4"
                    type="button"
                    >
                    Recuperar
                    </Button>
                </div>
            </form>
            <div className="text-[#0C0E3E]">
                <p>¿No tienes una cuenta? <a href="#" onClick={() => onChangeStep?.(AuthStep.SignUp)} className="text-primary">Regístrate</a></p>
            </div>
        </section>
    );
}