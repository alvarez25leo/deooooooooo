import { Input } from "@heroui/input";
import CustomInput from "@/components/inputs/CustomInput";
import PhoneInput from "@/components/inputs/PhoneInput";
import StepperHeader from "./StepperHeader";
import ErrorMessage from "@/components/errors/ErrorMessage";

interface StepIdentityProps {
  formik: any;
  origin?: string;
}

export default function StepIdentity({ formik, origin }: StepIdentityProps) {

  const classNameError = origin === "footer" ? "text-white text-center px-2 py-4 rounded-2xl bg-brand/10 mb-5" : "";

  return (
    <>
      <StepperHeader
        title="Identificación"
        description="Primero, cuéntanos quién eres"
        showStepDots={true}
        stepDotTotal={4}
        stepDotCurrent={1}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className={origin === "footer" ? "flex flex-col-reverse gap-2" : "flex flex-col gap-2"}>
        <div className={origin === "footer" ? "flex flex-col gap-4" : "flex flex-col md:flex-row gap-4 md:gap-4"}>
          <CustomInput
            isRequired
            label="Nombre Completo"
            name='fullName'
            theme={origin === "footer" ? "secondary" : "primary"}
            onChange={formik.handleChange}
            value={formik.values.fullName}
            isError={!!formik.errors.fullName && formik.touched.fullName}
          />
          <CustomInput
            isRequired
            label="Correo electrónico"
            name='email'
            theme={origin === "footer" ? "secondary" : "primary"}
            value={formik.values.email}
            onChange={formik.handleChange}
            isError={!!formik.errors.email && formik.touched.email}
          />
          <PhoneInput
            value={formik.values.phone}
            onChange={formik.handleChange}
            isError={!!formik.errors.phone && formik.touched.phone}
            theme={origin === "footer" ? "secondary" : "primary"}
            touched={formik.touched.phone}
          />
        </div>
          {(!!formik.errors.fullName && formik.touched.fullName || 
            !!formik.errors.email && formik.touched.email ||
            !!formik.errors.phone && formik.touched.phone)  && (
            <ErrorMessage className={classNameError} message="¡Casi lo logras! Solo falta completar todos los campos obligatorios ✍️." />
          )}
      </div>
    </>
  );
}