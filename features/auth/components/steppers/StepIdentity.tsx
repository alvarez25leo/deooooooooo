import StepperHeader from "./StepperHeader";
import StepRegisterError from "./StepRegisterError";

import CustomInput from "@/components/inputs/CustomInput";
import PhoneInput from "@/components/inputs/PhoneInput";

interface StepIdentityProps {
  formik: any;
  origin?: string;
  errorPhone?: boolean;
  errorEmail?: boolean;
  errorApi?: boolean;
  error?: string;
}

export default function StepIdentity({
  formik,
  origin,
  errorPhone,
  errorEmail,
  errorApi,
  error,
}: StepIdentityProps) {
  const clearFieldError = (field: string) => {
    if (formik.errors[field]) {
      formik.setFieldError(field, undefined);
    }
  };

  return (
    <>
      <StepperHeader
        description="Primero, cuéntanos quién eres"
        descriptionClassName={origin === "footer" ? "text-white" : ""}
        showStepDots={origin === "footer" ? false : true}
        stepDotCurrent={1}
        stepDotTotal={4}
        title="Identificación"
        titleClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className="flex flex-col gap-2">
        {origin === "footer" && (
          <StepRegisterError
            errorApi={errorApi}
            errorEmail={errorEmail}
            errorPhone={errorPhone}
            formik={formik}
            origin={origin}
            message={error}
          />
        )}
        <div
          className={
            origin === "footer"
              ? "flex flex-col gap-4"
              : "flex flex-col md:flex-row gap-4 md:gap-4"
          }
        >
          <CustomInput
            isError={!!formik.errors.fullName && formik.touched.fullName}
            name="fullName"
            placeholder="Nombre Completo"
            theme={origin === "footer" ? "secondary" : "primary"}
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onFocus={() => clearFieldError("fullName")}
          />
          <CustomInput
            isError={
              (!!formik.errors.email && formik.touched.email) || errorEmail
            }
            name="email"
            placeholder="Correo electrónico"
            theme={origin === "footer" ? "secondary" : "primary"}
            value={formik.values.email}
            onChange={formik.handleChange}
            onFocus={() => clearFieldError("email")}
          />
          <PhoneInput
            isError={
              (!!formik.errors.phone && formik.touched.phone) || errorPhone
            }
            theme={origin === "footer" ? "secondary" : "primary"}
            touched={formik.touched.phone}
            value={formik.values.phone}
            onChange={formik.handleChange}
            onFocus={() => clearFieldError("phone")}
          />
        </div>
      </div>
    </>
  );
}
