export interface RegisterFormDefaults {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  communication: string;
  frequency: string;
  new_topic: string;
  new_topic_id?: number;
  password?: string;
  confirm_password?: string;
}

export const registerFormInitialValues: RegisterFormDefaults = {
  fullName: "",
  email: "",
  phone: "",
  interests: [],
  communication: "",
  frequency: "",
  new_topic: "",
  new_topic_id: undefined,
  password: "",
  confirm_password: "",
};
