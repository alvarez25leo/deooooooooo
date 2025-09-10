import * as Yup from "yup";

export const changePasswordSchema = Yup.object({
    new_password: Yup.string()
        .min(8, "Mínimo 8 caracteres")
        .matches(/[A-Z]/, "Debe incluir al menos una mayúscula")
        .matches(/[a-z]/, "Debe incluir al menos una minúscula")
        .matches(/\d/, "Debe incluir al menos un número")
        .matches(/[^A-Za-z0-9]/, "Debe incluir un caracter especial")
        .required("required"),
    confirm_password: Yup.string()
        .oneOf([Yup.ref("new_password")], "Las contraseñas no coinciden")
        .required("required"),
    //  token: Yup.string().required("Falta el token de recuperación"),
});