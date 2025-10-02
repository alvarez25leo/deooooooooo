import StepperHeader from "./StepperHeader";
import StepRegisterError from "./StepRegisterError";

import CustomInputForm from "@/components/inputs/CustomInputForm";
import PhoneInputForm from "@/components/inputs/PhoneInputForm";
import PswInputForm from "@/components/inputs/PswInputForm";
import ErrorMessage from "@/components/errors/ErrorMessage";

interface StepIdentityProps {
  formik: any;
  origin?: string;
  errorPhone?: boolean;
  errorEmail?: boolean;
  errorApi?: boolean;
  error?: string;
}

export default function StepIdentityMore({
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
        showStepDots={false}
        title="Identificación"
      />
      <div className="flex flex-col gap-2">
        <StepRegisterError
          errorApi={errorApi}
          errorEmail={errorEmail}
          errorPhone={errorPhone}
          message={error}
          formik={formik}
          origin={origin}
          className="mb-4"
        />
        <div className="flex flex-col gap-4">
          <CustomInputForm
            isError={Boolean(
              !!formik.errors.fullName && formik.touched.fullName,
            )}
            errorMessage={
              formik.touched.fullName ? formik.errors.fullName : undefined
            }
            name="fullName"
            placeholder="Nombre Completo"
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            onFocus={() => clearFieldError("fullName")}
          />
          <CustomInputForm
            isError={Boolean(
              (!!formik.errors.email && formik.touched.email) || errorEmail,
            )}
            errorMessage={
              formik.touched.email ? formik.errors.email : undefined
            }
            name="email"
            placeholder="Correo electrónico"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            onFocus={() => clearFieldError("email")}
          />
          <PhoneInputForm
            isError={Boolean(
              (!!formik.errors.phone && formik.touched.phone) || errorPhone,
            )}
            errorMessage={
              formik.touched.phone ? formik.errors.phone : undefined
            }
            touched={formik.touched.phone}
            value={formik.values.phone}
            onChange={formik.handleChange}
            onFocus={() => clearFieldError("phone")}
          />
          {/* NEW PASSWORD */}
          <div>
            <PswInputForm
              isError={Boolean(
                formik.touched.password && formik.errors.password,
              )}
              name="password"
              placeholder="Ingresa nueva contraseña"
              value={formik.values.password}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              onFocus={() => clearFieldError("password")}
            />
            {formik.touched.password &&
              formik.errors.password &&
              formik.errors.password !== "required" && (
                <ErrorMessage
                  className="text-sm"
                  message={formik.errors.password}
                />
              )}
          </div>

          {/* CONFIRM PASSWORD */}
          <div>
            <PswInputForm
              isError={Boolean(
                formik.touched.confirm_password &&
                  formik.errors.confirm_password,
              )}
              name="confirm_password"
              placeholder="Repetir contraseña"
              value={formik.values.confirm_password}
              onBlur={formik.handleBlur}
              onChange={formik.handleChange}
              onFocus={() => clearFieldError("confirm_password")}
            />
            {formik.touched.confirm_password &&
              formik.errors.confirm_password &&
              formik.errors.confirm_password !== "required" && (
                <ErrorMessage
                  className="text-sm"
                  message={formik.errors.confirm_password}
                />
              )}
          </div>
        </div>
      </div>
    </>
  );
}
