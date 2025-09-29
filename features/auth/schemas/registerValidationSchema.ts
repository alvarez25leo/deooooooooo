import * as Yup from "yup";

export const createRegisterValidationSchema = (forcePsw?: boolean) => {
  const baseSchema = {
    fullName: Yup.string()
      .trim()
      .min(3, "Ingresa tu nombre completo")
      .matches(
        /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
        "El nombre no debe contener caracteres especiales ni números",
      )
      .required("El nombre es obligatorio"),
    email: Yup.string()
      .trim()
      .email("Ingresa un correo electrónico válido")
      .required("El correo electrónico es obligatorio"),
    phone: Yup.string()
      .trim()
      .matches(/^9\d{8}$/, "El número de celular debe tener 9 dígitos y empezar con 9")
      .required("El número de celular es obligatorio"),
    interests: Yup.array()
      .min(1, "Selecciona al menos un interés")
      .required("Selecciona al menos un interés"),
    communication: Yup.string().trim().required("Selecciona un estilo de comunicación"),
    frequency: Yup.string().trim().required("Selecciona una frecuencia"),
  };

  if (forcePsw) {
    return Yup.object({
      ...baseSchema,
      password: Yup.string()
        .min(8, "Mínimo 8 caracteres")
        .matches(/[A-Z]/, "Debe incluir al menos una mayúscula")
        .matches(/[a-z]/, "Debe incluir al menos una minúscula")
        .matches(/\d/, "Debe incluir al menos un número")
        .matches(/[^A-Za-z0-9]/, "Debe incluir un caracter especial")
        .required("required"),
      confirm_password: Yup.string()
        .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
        .required("required"),
    });
  }

  return Yup.object(baseSchema);
};

// Esquemas específicos para casos particulares
export const registerSchemaBase = Yup.object({
  fullName: Yup.string()
    .trim()
    .min(3, "Ingresa tu nombre completo")
    .matches(
      /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
      "El nombre no debe contener caracteres especiales ni números",
    )
    .required("El nombre es obligatorio"),
  email: Yup.string()
    .trim()
    .email("Ingresa un correo electrónico válido")
    .required("El correo electrónico es obligatorio"),
  phone: Yup.string()
    .trim()
    .matches(/^9\d{8}$/, "El número de celular debe tener 9 dígitos y empezar con 9")
    .required("El número de celular es obligatorio"),
  interests: Yup.array()
    .min(1, "Selecciona al menos un interés")
    .required("Selecciona al menos un interés"),
  communication: Yup.string().trim().required("Selecciona un estilo de comunicación"),
  frequency: Yup.string().trim().required("Selecciona una frecuencia"),
});

export const passwordValidationSchema = {
  password: Yup.string()
    .min(8, "Mínimo 8 caracteres")
    .matches(/[A-Z]/, "Debe incluir al menos una mayúscula")
    .matches(/[a-z]/, "Debe incluir al menos una minúscula")
    .matches(/\d/, "Debe incluir al menos un número")
    .matches(/[^A-Za-z0-9]/, "Debe incluir un caracter especial")
    .required("required"),
  confirm_password: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
    .required("required"),
};

export const registerSchemaWithPassword = registerSchemaBase.concat(
  Yup.object(passwordValidationSchema)
);