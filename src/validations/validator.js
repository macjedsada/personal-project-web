import { object, string, ref } from "yup";

const mobileValidate = /^[0-9]{10,15}$/;

export const registerSchema = object({
  username: string().required(),
  email: string().email(),
  mobile: string().matches(mobileValidate),
  password: string().min(4).required(),
  confirmPassword: string().oneOf(
    [ref("password")],
    "Confirm password must match password"
  ),
});
export const loginSchema = object({
  email: string().email().required(),
  password: string().min(4).required(),
});
