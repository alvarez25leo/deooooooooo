import CustomInput from "@/components/inputs/CustomInput";
import PhoneInput from "@/components/inputs/PhoneInput";
import StepperHeader from "./StepperHeader";
import StepRegisterError from "./StepRegisterError";

interface StepIdentityProps {
  formik: any;
  origin?: string;
  errorPhone?: boolean;
  errorEmail?: boolean;
  errorApi?: boolean;
}

export default function StepIdentity({ formik, origin, errorPhone, errorEmail, errorApi }: StepIdentityProps) {

  const clearFieldError = (field: string) => {
    if (formik.errors[field]) {
      formik.setFieldError(field, undefined);
    }
  };

  return (
    <>
      <StepperHeader
        title="Identificación"
        description="Primero, cuéntanos quién eres"
        showStepDots={origin === "footer" ? false : true}
        stepDotTotal={4}
        stepDotCurrent={1}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className={origin === "footer" ? "flex flex-col-reverse gap-2" : "flex flex-col gap-2"}>
        <div className={origin === "footer" ? "flex flex-col gap-4" : "flex flex-col md:flex-row gap-4 md:gap-4"}>
          <CustomInput
            placeholder="Nombre Completo"
            name='fullName'
            theme={origin === "footer" ? "secondary" : "primary"}
            onChange={formik.handleChange}
            value={formik.values.fullName}
            isError={!!formik.errors.fullName && formik.touched.fullName}
            onFocus={() => clearFieldError('fullName')}
          />
          <CustomInput
            placeholder="Correo electrónico"
            name='email'
            theme={origin === "footer" ? "secondary" : "primary"}
            value={formik.values.email}
            onChange={formik.handleChange}
            isError={(!!formik.errors.email && formik.touched.email)||errorEmail}
            onFocus={() => clearFieldError('email')}
          />
          <PhoneInput
            value={formik.values.phone}
            onChange={formik.handleChange}
            isError={(!!formik.errors.phone && formik.touched.phone)||errorPhone}
            theme={origin === "footer" ? "secondary" : "primary"}
            touched={formik.touched.phone}
            onFocus={() => clearFieldError('phone')}
          />
        </div>
        {origin === "footer" && (
          <StepRegisterError
            formik={formik}
            errorPhone={errorPhone}
            errorEmail={errorEmail}
            errorApi={errorApi}
            origin={origin}
          />
        )}
      </div>
    </>
  );
}