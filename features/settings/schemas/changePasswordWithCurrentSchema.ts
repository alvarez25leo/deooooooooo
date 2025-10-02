import * as Yup from "yup";

export const changePasswordWithCurrentSchema = Yup.object({
  current_password: Yup.string().required("La contraseña actual es requerida"),
  new_password: Yup.string()
    .min(8, "Mínimo 8 caracteres")
    .matches(/[A-Z]/, "Debe incluir al menos una mayúscula")
    .matches(/[a-z]/, "Debe incluir al menos una minúscula")
    .matches(/\d/, "Debe incluir al menos un número")
    .matches(/[^A-Za-z0-9]/, "Debe incluir un caracter especial")
    .required("La nueva contraseña es requerida"),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("new_password")], "Las contraseñas no coinciden")
    .required("La confirmación de contraseña es requerida"),
});
