import { z } from "zod";

export const SignInSchema = z.object({
  email: z
    .string({ error: "El correo es obligatorio" })
    .trim()
    .min(1, "El correo es obligatorio")
    .pipe(
      z.email({
        message: "El correo no es válido",
      }),
    ),
  password: z.string().trim().min(1, {
    message: "La contraseña es obligatoria",
  }),
});

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string(),
  permission: z.array(z.string()),
});

export const AuthResponseSchema = z.object({
  user: UserSchema,
  access_token: z.string(),
  refresh_token: z.string(),
});

export type AuthResponse = z.infer<typeof AuthResponseSchema>;
export type SignInFormDataType = z.infer<typeof SignInSchema>;
