import * as React from "react";
import { signInService } from "@/features/auth/services/auth.service";
import { SignInPayload, SignInResponse } from "@/features/SignIn/interfaces/signIn";

export function useSignIn() {
const [loading, setLoading] = React.useState(false);
const [error, setError] = React.useState<string | null>(null);

const login = async (payload: SignInPayload) => {
    setLoading(true);
    setError(null);
    try {
        const res: SignInResponse = await signInService(payload);
        
        // Guardar datos del usuario en localStorage para el contexto
        if (typeof window !== "undefined" && res.user_id) {
            // Como la API solo devuelve user_id, creamos un objeto de usuario básico
            // En una implementación real, deberías hacer una llamada adicional para obtener los datos completos del usuario
            const userData = {
                id: res.user_id,
                name: res.name, // Esto debería venir de la API
                email: payload.identifier, // Usamos el email del login
                avatar: undefined
            };
            localStorage.setItem("user_data", JSON.stringify(userData));
        }

        
        
        return res;
    } catch (e: any) {
        const msg = e?.response?.data?.detail.error ?? "api_error";
        setError(msg);
        throw e;
    } finally {
        setLoading(false);
    }
};

return { login, loading, error, setError };
}
