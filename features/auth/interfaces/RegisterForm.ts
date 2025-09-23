export interface RegisterFormDefaults {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  communication: string;
  frequency: string;
  new_topic: string;
}

export const registerFormInitialValues: RegisterFormDefaults = {
  fullName: "",
  email: "",
  phone: "",
  interests: [],
  communication: "",
  frequency: "",
  new_topic: "",
};