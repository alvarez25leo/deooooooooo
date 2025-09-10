import * as Yup from "yup";

export const signInSchema = Yup.object({
  identifier: Yup.string()
    .email("Ingresa un correo válido")
    .required("El correo es obligatorio"),
  password: Yup.string()
    .min(6, "Mínimo 6 caracteres")
    .required("La contraseña es obligatoria"),
});