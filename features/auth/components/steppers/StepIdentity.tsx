import { Input } from "@heroui/input";
import CustomInput from "@/components/inputs/CustomInput";
import PhoneInput from "@/components/inputs/PhoneInput";
import StepperHeader from "./StepperHeader";

interface StepIdentityProps {
  formik: any;
  origin?: string;
}

export default function StepIdentity({ formik, origin }: StepIdentityProps) {
  return (
    <>
      <StepperHeader
        title="Identificación"
        description="Primero, cuéntanos quién eres"
        showStepDots={true}
        titleClassName={origin === "footer" ? "text-white" : ""}
        descriptionClassName={origin === "footer" ? "text-white" : ""}
      />
      <div className={origin === "footer" ? "flex flex-col gap-4" : "flex flex-col md:flex-row gap-4 md:gap-4"}>
        <CustomInput
          isRequired
          label="Nombre Completo"
          name='fullName'
          theme={origin === "footer" ? "secondary" : "primary"}
          onChange={formik.handleChange}
          value={formik.values.fullName}
          errorMessage={formik.touched.fullName ? formik.errors.fullName : undefined}
          isInvalid={!!formik.errors.fullName && formik.touched.fullName}
        />
        <CustomInput
          isRequired
          label="Correo electrónico"
          name='email'
          theme={origin === "footer" ? "secondary" : "primary"}
          value={formik.values.email}
          onChange={formik.handleChange}
          errorMessage={formik.touched.email ? formik.errors.email : undefined}
          isInvalid={!!formik.errors.email && formik.touched.email}
        />
            <PhoneInput
              value={formik.values.phone}
              onChange={formik.handleChange}
              errorMessage={formik.touched.phone ? formik.errors.phone : undefined}
              isInvalid={!!formik.errors.phone && formik.touched.phone}
              theme={origin === "footer" ? "secondary" : "primary"}
              touched={formik.touched.phone}
            />
      </div>
    </>
  );
}