export interface RegisterUserDTO {
  phone_number: string;
  dial_code: string;
  name: string;
  email: string;
  job: string;
  language: "es" | "en";
  channel: "web";
}