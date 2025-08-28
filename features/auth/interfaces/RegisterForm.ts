export interface RegisterFormDefaults {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  communication: string;
  frequency: string;
}

export const registerFormInitialValues: RegisterFormDefaults = {
  fullName: "",
  email: "",
  phone: "",
  interests: [],
  communication: "",
  frequency: "",
};