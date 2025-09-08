export interface RegisterUserDTO {
  phone_number: string;
  dial_code: string;
  name: string;
  email: string;
  job: string;
  language: "es" | "en";
  channel: "web";
}

export type RegisterUserResponse = {
  user_id?: string;
  user_uuid?: string;
  phone_number?: string;
  email?: string;
  dial_code?: string;
  name?: string;
  birth_date?: string | null;
  gender?: string | null;
  language?: string;
  channel?: string;
  created_at?: string;
  updated_at?: string;
  useragent?: string;
  ip?: string;
  // Campos para respuesta de suscripción incompleta
  message?: string;
  subscription_status?: string;
  error?: any[];
  missing_fields?: string[];
  subscription_id?: string | null;
  filled_fields?: Record<string, any>;
};