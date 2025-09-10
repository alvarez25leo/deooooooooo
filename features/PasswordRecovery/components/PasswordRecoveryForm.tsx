import * as React from "react";
import TitleSection from "@/features/SignIn/components/TitleSection";
import CustomInputForm from "@/components/inputs/CustomInputForm";
import { Button } from "@heroui/button";
import { AuthStep } from "@/features/auth/enums/authStep";
import PswInputForm from "@/components/inputs/PswInputForm";

interface PasswordRecoveryFormProps {
    onChangeStep?: (step: AuthStep) => void;
}

export default function PasswordRecoveryForm ({ onChangeStep }: PasswordRecoveryFormProps) {

    return (
        <section className="flex flex-col gap-6 w-full">
            <TitleSection
                title="Establece tu contraseña"
                description="Establece una nueva contraseña para tu cuenta"
            />
            <form className="flex flex-col gap-4">
                <PswInputForm
                    type="password"
                    name="password"
                    placeholder="Ingresa nueva contraseña"
                />
                <PswInputForm
                    type="ConfirmPassword"
                    name="ConfirmPassword"
                    placeholder="Repetir contraseña"
                />
                <div className="w-full">
                    <Button
                    color="primary"
                    radius="full"
                    className="w-full font-semibold bg-dark text-white mt-4"
                    type="button"
                    >
                        Cambiar contraseña
                    </Button>
                </div>
            </form>
            <div className="text-[#0C0E3E]">
                <p>¿No tienes una cuenta? <a href="#" onClick={() => onChangeStep?.(AuthStep.SignUp)} className="text-primary">Regístrate</a></p>
            </div>
        </section>
    );
}