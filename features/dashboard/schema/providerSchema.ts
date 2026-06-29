import { z } from "zod";

export const ProviderFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe contener al menos 3 caracteres.")
    .max(150, "El nombre no puede exceder los 150 caracteres."),

  rfc: z
    .string()
    .trim()
    .min(12, "El RFC debe contener al menos 12 caracteres.")
    .max(13, "El RFC no puede exceder los 13 caracteres.")
    .regex(
      /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/,
      "El RFC no tiene un formato válido.",
    ),

  email: z.string().trim().email("Debe ingresar un correo electrónico válido."),

  phone: z
    .string()
    .trim()
    .min(10, "El teléfono debe contener 10 dígitos.")
    .max(10, "El teléfono debe contener 10 dígitos.")
    .regex(/^\d+$/, "El teléfono solo puede contener números."),

  address: z
    .string()
    .trim()
    .min(5, "La dirección debe contener al menos 5 caracteres.")
    .max(255, "La dirección no puede exceder los 255 caracteres."),
});

export const ProviderSchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
  deletedAt: z.string().nullable(),
  name: z.string().min(1),
  rfc: z.string().min(1),
  email: z.string(),
  phone: z.string().nullable(),
  address: z.string(),
  status: z.enum(["ACTIVE", "INACTIVE"]),
});

export const ProvidersSchema = z.array(ProviderSchema);
export type Provider = z.infer<typeof ProviderSchema>;
export type Providers = z.infer<typeof ProvidersSchema>;
export type ProviderFormDataType = z.infer<typeof ProviderFormSchema>;
