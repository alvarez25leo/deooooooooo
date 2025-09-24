export interface RegisterFormDefaults {
  fullName: string;
  email: string;
  phone: string;
  interests: string[];
  communication: string;
  frequency: string;
  new_topic: string;
  new_topic_id?: number;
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
};