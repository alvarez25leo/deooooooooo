import * as Yup from "yup";

export const forgotPasswordSchema = Yup.object({
  email: Yup.string()
    .email("Ingresa un correo válido")
    .required("El correo es obligatorio"),
});