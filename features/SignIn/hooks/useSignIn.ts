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
        // if (typeof window !== "undefined") {
        //     localStorage.setItem("access_token", res.access_token || "");
        // }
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
